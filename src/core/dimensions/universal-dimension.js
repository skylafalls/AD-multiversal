import { DimensionState } from "./dimension";
class UniversalDimensionState extends DimensionState {
  constructor(tier) {
    super(() => player.dimensions.universal, tier);
    const BASE_COSTS = [null, 1, 10, 100, 1e5, 1e8, 1e15, 1e25, 1e40];
    this._baseCost = new Decimal(BASE_COSTS[tier]);
  }

  /** @returns {Decimal} */
  calculateCost(amount) {
    let scaledAmount = amount;
    let baseCost = this._baseCost.mul(Decimal.pow(this.costMultiplier, scaledAmount));
    return baseCost;
  }

  /**
   *
   * @param {Decimal} currency
   * @returns {Decimal}
   */
  calculateBulk(currency) {
    const bulk = currency.div(this._baseCost).log(this.costMultiplier).add(1).floor();
    if (!Decimal.isFinite(bulk) || bulk.lt(1)) return DC.D0;
    return bulk;
  }

  get cost() {
    return this.calculateCost(this.bought);
  }

  get isAvailableForPurchase() {
    return this.isAffordable;
  }

  get isAffordable() {
    return Currency.godParticles.gte(this.cost);
  }

  /**
   * @returns {Decimal}
   */
  get multiplier() {
    /** @type {Decimal} */
    let mult = DC.D1;
    mult = mult.mul(Decimal.pow(this.powerMultiplier, this.bought));
    mult = mult.timesEffectOf(RemedialUpgrade(7));
    return mult;
  }

  get productionPerSecond() {
    let production = this.amount.times(this.multiplier);
    return production;
  }

  get rateOfChange() {
    const tier = this.tier;
    if (tier === 8) {
      return DC.D0;
    }
    const toGain = UniversalDimension(tier + 1).productionPerSecond;
    const current = Decimal.max(this.amount, 1);
    return toGain.times(10).dividedBy(current).times(getGameSpeedupForDisplay().mul(getRealSpeedupForDisplay()));
  }

  get isProducing() {
    return this.amount.gt(0);
  }

  get powerMultiplier() {
    return Decimal.mul(2, this.tier);
  }

  get costMultiplier() {
    return Decimal.mul(8, this.tier)
  }

  resetAmount() {
    this.amount = new Decimal(this.bought);
  }

  fullReset() {
    this.amount = DC.D0;
    this.bought = DC.D0;
    this.isUnlocked = false;
  }

  buySingle() {
    if (!this.isAvailableForPurchase) return false;

    Currency.godParticles.purchase(this.cost);
    this.bought = this.bought.add(1)
    this.amount = this.amount.add(1);

    if (EternityChallenge(8).isRunning) {
      player.eterc8ids -= 1;
    }

    return true;
  }

  buyMax() {
    if (!this.isAvailableForPurchase) return false;
    const purchases = this.calculateBulk(Currency.godParticles.value);
    const cost = this.calculateCost(purchases.sub(1));

    if (Currency.godParticles.lt(cost)) return false;

    this.amount = this.amount.add(purchases.sub(this.bought));
    this.bought = purchases;

    return true;
  }
}

/**
 * @function
 * @param {number} tier
 * @return {UniversalDimensionState}
 */
export const UniversalDimension = UniversalDimensionState.createAccessor();

export const UniversalDimensions = {
  /**
   * @type {UniversalDimensionState[]}
   */
  all: UniversalDimension.index.compact(),

  fullReset() {
    for (const dimension of this.all) {
      dimension.fullReset();
    }
  },

  resetAmount() {
    for (const dimension of this.all) {
      dimension.resetAmount();
    }
  },

  get conversionRate() {
    return DC.D5;
  },

  get fragmentEffect() {
    return Currency.universeFragments.value.pow(this.conversionRate).add(1);
  },

  maxAll() {
    for (const dimension of this.all) {
      dimension.buyMax();
    }
  },

  tick(diff) {
    for (let tier = 8; tier > 1; tier--) {
      UniversalDimension(tier).produceDimensions(UniversalDimension(tier - 1), diff);
    }

    UniversalDimension(1).produceCurrency(Currency.universeFragments, diff);
  }
};
