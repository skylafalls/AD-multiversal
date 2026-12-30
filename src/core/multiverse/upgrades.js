import { SetPurchasableMechanicState, RebuyableMechanicState } from "../game-mechanics";

class RemedialUpgradeState extends SetPurchasableMechanicState {
  constructor(config) {
    super(config);
    this.registerEvents(config.checkEvent, () => this.tryUnlock());
  }

  get name() {
    return this.config.name;
  }

  get shortDescription() {
    return this.config.shortDescription ? this.config.shortDescription() : "";
  }

  get requirement() {
    return handlePossibleFunction(this.config.requirement);
  }

  get lockEvent() {
    return handlePossibleFunction(this.config.lockEvent);
  }

  get currency() {
    return Currency.multiversalRemains;
  }

  get set() {
    return player.multiverse.remedialUpgrades;
  }

  set set(value) {
    player.multiverse.remedialUpgrades = value;
  }

  get hasPlayerLock() {
    return player.multiverse.remedialUpgradeLocks.has(this.id);
  }

  set hasPlayerLock(value) {
    if (value) player.multiverse.remedialUpgradeLocks.add(this.id);
    else player.multiverse.remedialUpgradeLocks.delete(this.id);
  }

  get isLockingMechanics() {
    const shouldBypass = this.config.bypassLock?.() ?? false;
    return this.hasPlayerLock && this.isPossible && !shouldBypass && !this.isAvailableForPurchase;
  }

  // Required to be changed this way to avoid direct prop mutation in Vue components
  setMechanicLock(value) {
    this.hasPlayerLock = value;
  }

  toggleMechanicLock() {
    this.hasPlayerLock = !this.hasPlayerLock;
  }

  // Note we don't actually show the modal if we already failed or unlocked it
  tryShowWarningModal(specialLockText) {
    if (this.isPossible && !this.isAvailableForPurchase) {
      Modal.upgradeLock.show({ upgrade: this, isImaginary: false, mechanicType: "remedial", specialLockText });
    }
  }

  get isAvailableForPurchase() {
    return player.multiverse.unlockedRemedialUpgrades.has(this.id);
  }

  get isPossible() {
    return this.config.hasFailed ? !this.config.hasFailed() : true;
  }

  tryUnlock() {
    const realityReached = PlayerProgress.multiverseUnlocked();
    if (!realityReached || this.isAvailableForPurchase || !this.config.checkRequirement()) return;
    player.multiverse.unlockedRemedialUpgrades.add(this.id);
    if (player.options.notifications.multiverseUpgrade) GameUI.notify.info(`You've unlocked a Remdial Upgrade: ${this.config.name}`);
    this.hasPlayerLock = false;
  }

  onPurchased() {
    EventHub.dispatch(GAME_EVENT.MULTIVERSE_UPGRADE_BOUGHT);
  }
}

class RebuyableRemedialUpgradeState extends RebuyableMechanicState {
  get currency() {
    return Currency.multiversalRemains;
  }

  get boughtAmount() {
    return player.multiverse.remedialRebuyables[this.id];
  }

  set boughtAmount(value) {
    player.multiverse.remedialRebuyables[this.id] = value;
  }
}

class GodlyUpgradeState extends SetPurchasableMechanicState {
  constructor(config) {
    super(config);
    this.registerEvents(config.checkEvent, () => this.tryUnlock());
  }

  get name() {
    return this.config.name;
  }

  get shortDescription() {
    return this.config.shortDescription ? this.config.shortDescription() : "";
  }

  get requirement() {
    return handlePossibleFunction(this.config.requirement);
  }

  get lockEvent() {
    return handlePossibleFunction(this.config.lockEvent);
  }

  get currency() {
    return Currency.godParticles;
  }

  get set() {
    return player.multiverse.godlyUpgrades;
  }

  set set(value) {
    player.multiverse.godlyUpgrades = value;
  }

  get hasPlayerLock() {
    return player.multiverse.godlyUpgradeLocks.has(this.id);
  }

  set hasPlayerLock(value) {
    if (value) player.multiverse.godlyUpgradeLocks.add(this.id);
    else player.multiverse.godlyUpgradeLocks.delete(this.id);
  }

  get isLockingMechanics() {
    const shouldBypass = this.config.bypassLock?.() ?? false;
    return this.hasPlayerLock && this.isPossible && !shouldBypass && !this.isAvailableForPurchase;
  }

  // Required to be changed this way to avoid direct prop mutation in Vue components
  setMechanicLock(value) {
    this.hasPlayerLock = value;
  }

  toggleMechanicLock() {
    this.hasPlayerLock = !this.hasPlayerLock;
  }

  // Note we don't actually show the modal if we already failed or unlocked it
  tryShowWarningModal(specialLockText) {
    if (this.isPossible && !this.isAvailableForPurchase) {
      Modal.upgradeLock.show({ upgrade: this, isImaginary: false, isMultiverse: true, specialLockText });
    }
  }

  get isAvailableForPurchase() {
    return player.multiverse.unlockedGodlyUpgrades.has(this.id);
  }

  get isPossible() {
    return this.config.hasFailed ? !this.config.hasFailed() : true;
  }

  tryUnlock() {
    const realityReached = PlayerProgress.multiverseUnlocked();
    if (!realityReached || this.isAvailableForPurchase || !this.config.checkRequirement()) return;
    player.multiverse.unlockedGodlyUpgrades.add(this.id);
    if (player.options.notifications.multiverseUpgrade) GameUI.notify.info(`You've unlocked a Godly Upgrade: ${this.config.name}`);
    this.hasPlayerLock = false;
  }

  onPurchased() {
    EventHub.dispatch(GAME_EVENT.MULTIVERSE_UPGRADE_BOUGHT);
  }
}

class RebuyableGodlyUpgradeState extends RebuyableMechanicState {
  get currency() {
    return Currency.godParticles;
  }

  get boughtAmount() {
    return player.multiverse.godlyRebuyables[this.id];
  }

  set boughtAmount(value) {
    player.multiverse.godlyRebuyables[this.id] = value;
  }
}


GodlyUpgradeState.index = mapGameData(
  GameDatabase.multiversal.godlyUpgrades,
  config => (config.id < 5
    ? new RebuyableGodlyUpgradeState(config)
    : new GodlyUpgradeState(config))
);

RemedialUpgradeState.index = mapGameData(
  GameDatabase.multiversal.remedialUpgrades,
  config => (config.id < 5
    ? new RebuyableRemedialUpgradeState(config)
    : new RemedialUpgradeState(config))
);

/**
 * @param {number} id
 * @return {GodlyUpgradeState|RebuyableGodlyUpgradeState}
 */
export const GodlyUpgrade = id => GodlyUpgradeState.index[id];

/**
 * @param {number} id
 * @return {RemedialUpgradeState|RebuyableRemedialUpgradeState}
 */
export const RemedialUpgrade = id => RemedialUpgradeState.index[id];

export const MultiversalUpgrades = {
  remedial: RemedialUpgradeState.index.compact(),
  godly: GodlyUpgradeState.index.compact(),
};
