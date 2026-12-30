import { Ra, V } from "./globals";

function addMultiverseTime(trueTime, realTime, time, resets, godParticles, remains) {
  player.records.recentMultiverses.pop();
  player.records.recentMultiverses.unshift([trueTime, realTime, time, resets, godParticles, remains]);
}

function updateMultiverseRecords() {
  player.records.bestMultiverse.trueTime = Math.min(player.records.bestMultiverse.trueTime, player.records.thisMultiverse.trueTime);
  player.records.bestMultiverse.realTime = player.records.bestMultiverse.realTime.min(player.records.thisMultiverse.realTime);
  player.records.bestMultiverse.time = player.records.bestMultiverse.time.min(player.records.thisMultiverse.time);
  player.records.bestMultiverse.GP = player.records.bestMultiverse.GP.max(player.multiverse.godParticles);
  player.records.bestMultiverse.MR = player.records.bestMultiverse.MR.max(player.multiverse.remains);
  player.records.bestMultiverse.MR = player.records.bestMultiverse.MR.max(player.multiverse.remains);
}

function giveMultiverseRewards() {
  player.multiverse.resets = player.multiverse.resets.add(1);
  Currency.godParticles.add(Multiverse.godParticleGain);
  Currency.multiversalRemains.add(Multiverse.remainsGain);
  updateMultiverseRecords();
  addMultiverseTime(
    player.records.thisMultiverse.trueTime,
    player.records.thisMultiverse.realTime,
    player.records.thisMultiverse.time,
    1,
    Multiverse.godParticleGain,
    Multiverse.remainsGain,
  );
}

export class MultiverseMilestoneState {
  constructor(config) {
    this.config = config;
  }

  get isReached() {
    return Currency.multiverses.gte(this.config.resets);
  }
}
export const MultiverseMilestone = mapGameDataToObject(
  GameDatabase.multiversal.milestones,
  config => new MultiverseMilestoneState(config));

export const Multiverse = {
  get godParticleGain() {
    let base = Currency.antimatter.value.max(1).log10().div(9e15).pow(player.multiverse.resets.max(1).log2());
    base = base.timesEffectOf(GodlyUpgrade(4));
    return base;
  },

  get remainsGain() {
    let base = Currency.realityShards.value.max(1).log10().div(Math.log10(Number.MAX_VALUE)).pow(player.multiverse.resets.max(1).log2());
    base = base.timesEffectOf(GodlyUpgrade(4));
    return base;
  },

  canReset() {
    return Pelle.isDoomed && player.antimatter.gte(DC.BIMAX);
  },

  // Called internally too, not just player-activated
  manualReset(forced = false) {
    if (!(this.canReset() || !forced)) return;
    if (!forced) {
      giveMultiverseRewards();
    }
    this.reset();
  },

  reset(first = false) {
    GameEnd.creditsClosed = false;
    GameEnd.creditsEverClosed = false;
    player.isGameEnd = false;
    // We set this ASAP so that the AD tab is immediately recreated without END formatting, and any lag which could
    // happen is instead hidden by the overlay from the credits rollback
    player.celestials.pelle.doomed = false;

    // This is where we "confirm" a speedrun as completed and store all its information into the previous run prop
    // before resetting everything.
    const speedrun = player.speedrun;
    if (speedrun.isActive) {
      player.speedrun.previousRuns[player.records.fullGameCompletions + 1] = {
        isSegmented: speedrun.isSegmented,
        usedSTD: speedrun.usedSTD,
        startDate: speedrun.startDate,
        name: speedrun.name,
        offlineTimeUsed: speedrun.offlineTimeUsed,
        records: [...speedrun.records],
        achievementTimes: JSON.parse(JSON.stringify(speedrun.achievementTimes)),
        seedSelection: speedrun.seedSelection,
        initialSeed: speedrun.initialSeed,
      };

      // For the sake of keeping a bounded savefile size, we only keep a queue of the last 100 full runs. The earliest
      // this will feasibly become an issue from nonstop speedruns is around 2030; I guess we can revisit it at that
      // point if we really need to, but I suspect this limit should be high enough
      const prevRunIndices = Object.keys(speedrun.previousRuns).map(k => Number(k));
      if (prevRunIndices.length > 100) player.speedrun.previousRuns[prevRunIndices.min()] = undefined;
    }
    EventHub.dispatch(GAME_EVENT.MULTIVERSE_RESET_BEFORE);

    // Modify beaten-game quantities before doing a carryover reset
    GlyphAppearanceHandler.unlockSet();
    this.resetResources();
    this.restoreResources();

    EventHub.dispatch(GAME_EVENT.MULTIVERSE_RESET_AFTER);

    // The ending animation ends at 12.5, although the value continues to increase after that. We set it to a bit above
    // 12.5 when we start the rollback animation to hide some of the unavoidable lag from all the reset functions
    GameEnd.removeAdditionalEnd = true;
    if (first) {
      GameEnd.additionalEnd = 15;
      Tab.dimensions.antimatter.show();
      // Without the delay, this causes the saving (and its notification) to occur during the credits rollback
      if (!PlayerProgress.endgameUnlocked()) {
        setTimeout(() => GameStorage.save(), 10000);
      }
    }
  },

  // Some QoL upgrades may not succesfully apply or needs an additional function call.
  // This function handles that.
  restoreResources() {
    if (MultiverseMilestone.keepRealities.isReached) {
      applyRUPG10();
    }
    if (MultiverseMilestone.keepContinuum.isReached && !MultiverseMilestone.keepImaginaryUpgrades.isReached) {
      player.reality.imaginaryUpgReqs |= (1 << ImaginaryUpgrade(15).bitindex) | (1 << ImaginaryUpgrade(20).bitindex);
      player.reality.imaginaryUpgradeBits |= (1 << ImaginaryUpgrade(15).bitindex) | (1 << ImaginaryUpgrade(20).bitindex);
    }
  },

  // Resets all pre-multiverse resources, and some multiverse stats
  resetResources() {
    // Stage 1: Celestials (Pelle to Teresa)

    /// Stage 1.1: Pelle
    player.celestials.pelle.doomed = false;
    player.celestials.pelle.upgrades = new Set();
    Currency.remnants.reset();
    Currency.realityShards.reset();
    player.celestials.pelle.records = {
      totalAntimatter: new Decimal(0),
      totalInfinityPoints: new Decimal(0),
      totalEternityPoints: new Decimal(0),
    };
    player.celestials.pelle.rebuyables = {
      antimatterDimensionMult: new Decimal(0),
      timeSpeedMult: new Decimal(0),
      glyphLevels: new Decimal(0),
      infConversion: new Decimal(0),
      galaxyPower: new Decimal(0),
      galaxyGeneratorAdditive: new Decimal(0),
      galaxyGeneratorMultiplicative: new Decimal(0),
      galaxyGeneratorAntimatterMult: new Decimal(0),
      galaxyGeneratorIPMult: new Decimal(0),
      galaxyGeneratorEPMult: new Decimal(0),
    };
    player.celestials.pelle.rifts.vacuum = {
      fill: new Decimal(0),
      active: false,
      reducedTo: 1,
    };
    player.celestials.pelle.rifts.decay = {
      fill: new Decimal(0),
      active: false,
      reducedTo: 1,
      percentageSpent: 0,
    };
    player.celestials.pelle.rifts.chaos = {
      fill: 0,
      active: false,
      reducedTo: 1,
    };
    player.celestials.pelle.rifts.recursion = {
      fill: new Decimal(0),
      active: false,
      reducedTo: 1,
    };
    player.celestials.pelle.rifts.paradox = {
      fill: new Decimal(0),
      active: false,
      reducedTo: 1,
    };
    player.celestials.pelle.progressBits = 0;
    player.celestials.pelle.galaxyGenerator.unlocked = false;
    player.celestials.pelle.galaxyGenerator.spentGalaxies = new Decimal(0);
    player.celestials.pelle.galaxyGenerator.generatedGalaxies = new Decimal(0);
    player.celestials.pelle.galaxyGenerator.phase = 0;
    player.celestials.pelle.galaxyGenerator.sacrificeActive = false;

    /// Stage 1.2: Laitela
    DarkMatterDimensions.reset();
    Currency.darkMatter.reset();
    player.celestials.laitela.maxDarkMatter = new Decimal(0);
    player.celestials.laitela.run = false;
    player.celestials.laitela.entropy = new Decimal(0);
    player.celestials.laitela.thisCompletion = new Decimal(3600);
    player.celestials.laitela.fastestCompletion = new Decimal(3600);
    player.celestials.laitela.difficultyTier = 0;
    player.celestials.laitela.upgrades = {};
    player.celestials.laitela.darkMatterMult = new Decimal(1);
    player.celestials.laitela.darkEnergy = new Decimal(0);
    player.celestials.laitela.singularities = new Decimal(0);
    player.celestials.laitela.singularityCapIncreases = new Decimal(0);
    player.celestials.laitela.lastCheckedMilestones = new Decimal(0);

    /// Stage 1.3: Ra
    player.celestials.ra.unlockBits = 0;
    player.celestials.ra.run = false;
    player.celestials.ra.charged = new Set();
    player.celestials.ra.disCharge = false;
    player.celestials.ra.peakGamespeed = DC.D1;
    for (const pet of Ra.pets.all) pet.reset();
    for (const res of player.celestials.ra.alchemy) {
      res.amount = new Decimal(0);
      res.reaction = false;
    }
    player.celestials.ra.highestRefinementValue = {
      power: new Decimal(0),
      infinity: new Decimal(0),
      time: new Decimal(0),
      replication: new Decimal(0),
      dilation: new Decimal(0),
      effarig: new Decimal(0)
    };

    player.celestials.ra.momentumTime = new Decimal(0);
    player.celestials.ra.unlocks = [];
    player.celestials.ra.run = false;
    player.celestials.ra.charged = new Set();
    player.celestials.ra.disCharge = false;
    player.celestials.ra.peakGamespeed = new Decimal(1);
    player.celestials.ra.petWithRemembrance = "";

    /// Stage 1.4: V
    player.celestials.v.unlockBits = 0;
    player.celestials.v.run = false;
    player.celestials.v.runUnlocks = [0, 0, 0, 0, 0, 0, 0, 0, 0];
    player.celestials.v.goalReductionSteps = [0, 0, 0, 0, 0, 0, 0, 0, 0];
    player.celestials.v.STSpent = 0;
    player.celestials.v.runGlyphs = [[], [], [], [], [], [], [], [], []];
    player.celestials.v.runRecords = [-10, DC.D0, DC.D0, DC.D0, DC.D0, DC.D0, 0, DC.D0, DC.D0];
    V.spaceTheorems = 0;

    /// Stage 1.5: Nameless Ones'
    if (!MultiverseMilestone.keepEnslaved.isReached) {
      player.celestials.enslaved.stored = DC.D0;
      player.celestials.enslaved.storedReal = DC.D0;
      player.celestials.enslaved.unlocks = [];
      player.celestials.enslaved.completed = false;
      player.celestials.enslaved.tesseracts = DC.D0;
      player.celestials.enslaved.hasSecretStudy = false;
      player.celestials.enslaved.feltEternity = false;
      player.celestials.enslaved.progressBits = 0;
    }
    player.celestials.enslaved.isStoring = false;
    player.celestials.enslaved.isStoringReal = false;
    player.celestials.enslaved.autoStoreReal = false;
    player.celestials.enslaved.isAutoReleasing = false;
    player.celestials.enslaved.run = false;

    /// Stage 1.6: Effarig
    player.celestials.effarig.relicShards = DC.D0;
    if (!MultiverseMilestone.keepEffarigLayers.isReached) player.celestials.effarig.unlockBits = 0;
    player.celestials.effarig.run = false;
    player.celestials.effarig.glyphWeights.ep = 25;
    player.celestials.effarig.glyphWeights.repl = 25;
    player.celestials.effarig.glyphWeights.dt = 25;
    player.celestials.effarig.glyphWeights.eternities = 25;
    player.celestials.effarig.autoAdjustGlyphWeights = false;

    /// Stage 1.7: Teresa
    if (!MultiverseMilestone.keepTeresaCanister.isReached) {
      player.celestials.teresa.pouredAmount = 0;
      player.celestials.teresa.unlockBits = 0;
    }
    player.celestials.teresa.run = false;
    player.celestials.teresa.bestRunAM = DC.D1;
    player.celestials.teresa.bestAMSet = [];
    player.celestials.teresa.perkShop = Array.repeat(DC.D0, 6);
    player.celestials.teresa.lastRepeatedMachines = DC.D0;
    player.celestials.teresa.lastRepeatediM = DC.D0;

    // Stage 2: Reality
    let protectedRows = 0;
    if (!MultiverseMilestone.keepRealities.isReached) Currency.realities.reset();
    player.partSimulatedReality = DC.D0;
    Currency.realityMachines.reset();
    player.reality.maxRM = DC.D0;
    player.reality.imaginaryMachines = DC.D0;
    player.reality.iMCap = DC.D0;
    player.reality.glyphs.undo = [];
    protectedRows = player.reality.glyphs.protectedRows;
    player.reality.glyphs.protectedRows = 0;
    Glyphs.deleteAllUnprotected();
    player.reality.glyphs.protectedRows = protectedRows;
    Glyphs.unequipAll(true);
    player.reality.glyphs.protectedRows = 0;
    Glyphs.deleteAllUnprotected();
    for (let allglyph = 0; allglyph < Glyphs.inventoryList.length; allglyph++) {
      if (Glyphs.inventoryList[allglyph].type !== "companion") Glyphs.removeFromInventory(Glyphs.inventoryList[allglyph]);
    }
    player.reality.glyphs.protectedRows = protectedRows;
    player.reality.glyphs.createdRealityGlyph = false;
    player.reality.initialSeed = Math.floor(Date.now() * Math.random() + 1);
    player.reality.seed = 1;
    player.reality.secondGaussian = 1e6;
    player.reality.musicSeed = Math.floor(Date.now() * Math.random() + 0xBCDDECCB);
    player.reality.musicSecondGaussian = 1e6;
    if (!MultiverseMilestone.keepRealityUpgrades.isReached) {
      player.reality.rebuyables = {
        1: DC.D0,
        2: DC.D0,
        3: DC.D0,
        4: DC.D0,
        5: DC.D0,
      };
      player.reality.upgradeBits = 0;
      player.reality.upgReqs = 0;
    }
    if (!MultiverseMilestone.keepImaginaryUpgrades,isReached) {
      player.reality.imaginaryUpgReqs = 0;
      player.reality.imaginaryUpgradeBits = 0;
    }
    player.reality.imaginaryRebuyables = {
      1: DC.D0,
      2: DC.D0,
      3: DC.D0,
      4: DC.D0,
      5: DC.D0,
      6: DC.D0,
      7: DC.D0,
      8: DC.D0,
      9: DC.D0,
      10: DC.D0,
    };
    player.reality.reqLock.reality = 0;
    player.reality.reqLock.imaginary = 0;
    if (!MultiverseMilestone.keepRealities.isReached) player.reality.perks = new Set();
    player.reality.respec = false;
    player.reality.showGlyphSacrifice = false;
    player.reality.showSidebarPanel = GLYPH_SIDEBAR_MODE.INVENTORY_MANAGEMENT;
    player.reality.autoAutoClean = false;
    player.reality.perkPoints = DC.D0;
    player.reality.unlockedEC = 0;
    player.reality.autoEC = true;
    player.reality.lastAutoEC = DC.D0;
    player.reality.partEternitied = DC.D0;
    player.reality.autoAchieve = true;
    player.reality.gainedAutoAchievements = true;
    player.reality.achTimer = DC.D0;
    player.reality.glyphs.sac.power = DC.D0;
    player.reality.glyphs.sac.infinity = DC.D0;
    player.reality.glyphs.sac.time = DC.D0;
    player.reality.glyphs.sac.replication = DC.D0;
    player.reality.glyphs.sac.dilation = DC.D0;
    player.reality.glyphs.sac.effarig = DC.D0;
    player.reality.glyphs.sac.reality = DC.D0;
    player.reality.hasCheckedFilter = false;
    if (ImaginaryUpgrade(22).isBought) ImaginaryUpgrade(22).onPurchased();
    player.blackHole = Array.range(0, 2).map(id => ({
      id,
      intervalUpgrades: DC.D0,
      powerUpgrades: DC.D0,
      durationUpgrades: DC.D0,
      phase: DC.D0,
      active: false,
      unlocked: false,
      activations: DC.D0,
    }));
    player.blackHolePause = false;
    player.blackHoleAutoPauseMode = 0;
    player.blackHolePauseTime = DC.D0;
    player.blackHoleNegative = DC.D1;

    // Stage 3: Eternity
    player.dilation.studies = [];
    player.dilation.active = false;
    player.dilation.upgrades.clear();
    player.dilation.rebuyables = {
      1: DC.D0,
      2: DC.D0,
      3: DC.D0,
      11: DC.D0,
      12: DC.D0,
      13: DC.D0
    };
    Currency.tachyonParticles.reset();
    player.dilation.nextThreshold = DC.E3;
    player.dilation.baseTachyonGalaxies = DC.D0;
    player.dilation.totalTachyonGalaxies = DC.D0;
    Currency.dilatedTime.reset();
    player.dilation.lastEP = DC.DM1;
    ECTimeStudyState.invalidateCachedRequirements();
    player.postC4Tier = 0;
    Currency.timeShards.reset();
    Currency.eternityPoints.reset();
    EternityUpgrade.epMult.reset();
    if (!MultiverseMilestone.keepRealities.isReached) Currency.eternities.reset();
    player.eternityUpgrades.clear();
    player.totalTickGained = DC.D0;
    player.totalTickBought = DC.D0;
    Currency.timeTheorems.reset();
    resetEternityRuns();
    player.eterc8ids = 50;
    player.eterc8repl = 40;
    fullResetTimeDimensions();
    resetTimeDimensions();
    if (!MultiverseMilestone.keepECs,isReached) player.eternityChalls = {};
    player.challenge.eternity.current = 0;
    player.challenge.eternity.unlocked = 0;
    player.challenge.eternity.requirementBits = 0;

    // Stage 4: Infinity and below
    player.IPMultPurchases = DC.D0;
    Currency.infinityPower.reset();
    player.respec = false;
    InfinityDimensions.fullReset();
    InfinityDimensions.resetAmount();
    Replicanti.reset(true);
    playerInfinityUpgradesOnReset();
    Currency.infinityPoints.reset();
    resetInfinityRuns();
    Currency.infinities.reset();
    Currency.infinitiesBanked.reset();
    player.partInfinityPoint = DC.D0;
    player.partInfinitied = DC.D0;
    secondSoftReset(false);
    player.sacrificed = DC.D0;
    player.buyUntil10 = true;
    player.dimensionBoosts = DC.D0;
    player.galaxies = DC.D0;
    player.break = false;
    resetTickspeed();
    AntimatterDimensions.reset();
    Currency.antimatter.reset();

    // Stage 5: Misc.
    UniversalDimensions.resetAmount();
    Currency.universeFragments.reset();
    resetChallengeStuff();
    Player.resetRequirements("multiverse");
    Lazy.invalidateAll();
    player.auto.bigCrunch.mode = 0;
    player.auto.eternity.mode = 0;
    initializeChallengeCompletions(true);
    Autobuyers.reset();
  }
};
