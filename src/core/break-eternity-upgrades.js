import { GameMechanicState, SetPurchasableMechanicState } from "./game-mechanics";

export class BreakEternityUpgradeState extends SetPurchasableMechanicState {
  get currency() {
    return Currency.eternityPoints;
  }

  get set() {
    return player.breakEternity.upgrades;
  }

  onPurchased() {}
}

class SecondEPMultiplierState extends GameMechanicState {
  constructor() {
    super({});
  }

  get isAffordable() {
    return Currency.eternityPoints.gte(this.cost);
  }

  get cost() {
    return this.costFormula(this.boughtAmount);
  }

  get boughtAmount() {
    return player.breakEternity.multiplierUpgrade;
  }

  set boughtAmount(value) {
    player.breakEternity.multiplierUpgrade = value;
  }

  get effectValue() {
    let powerBase = new Decimal(1.01);
    return Decimal.pow(powerBase, player.breakEternity.multiplierUpgrade);
  }

  purchase() {
    if (!this.isAffordable) return false;
    Currency.eternityPoints.subtract(this.cost);
    this.boughtAmount = this.boughtAmount.add(1);
    return true;
  }

  costFormula(bought) {
    let scaledAmount = bought;
    let baseCost = Decimal.pow10(Decimal.pow(3, scaledAmount).mul(1e7));
    return baseCost;
  }

  bulkFormula(currency) {
    let bulk = Decimal.log10(currency.log(3).div(1e7)).add(1).floor();
    return bulk;
  }

  reset() {
    this.boughtAmount = DC.D0;
  }

  buyMax() {
    if (!this.isAvailableForPurchase) return false;
    const purchases = this.bulkFormula(Currency.eternityPoints.value);
    const cost = this.costFormula(purchases.sub(1));

    if (Currency.eternityPoints.lt(cost)) return false;

    this.boughtAmount = purchases;
    Currency.eternityPoints.purchase(cost);

    return true;
  }
}

export const BreakEternityUpgrade = mapGameDataToObject(
  GameDatabase.eternity.breakUpgrades,
  config => new BreakEternityUpgradeState(config),
);

BreakEternityUpgrade.epMult = new SecondEPMultiplierState();

export function breakEternity() {
  player.breakEternity.broken = !player.breakEternity.broken;
  EventHub.dispatch(player.breakEternity.broken ? GAME_EVENT.BREAK_ETERNITY : GAME_EVENT.FIX_ETERNITY);
  GameUI.update();
}
