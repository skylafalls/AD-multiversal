<script>
import ArmageddonButton from "../../tabs/celestial-pelle/ArmageddonButton";
import RealityCurrencyHeader from "../../RealityCurrencyHeader";

import HeaderTickspeedInfo from "../HeaderTickspeedInfo";

import RealityButton from "./RealityButton";
import HeaderMultiverseContainer from "./HeaderMultiverseContainer.vue";

// This component contains antimatter and antimatter rate at the start of the game.
// Everything but antimatter (and optionally antimatter gain) is removed once Reality is unlocked,
// to make room for the reality button
export default {
  name: "HeaderCenterContainer",
  components: {
    HeaderTickspeedInfo,
    RealityCurrencyHeader,
    RealityButton,
    ArmageddonButton,
    HeaderMultiverseContainer,
  },
  data() {
    return {
      shouldDisplay: true,
      hasRealityButton: false,
      isDoomed: false,
      antimatter: new Decimal(0),
      antimatterPerSec: new Decimal(0),
      antimatterPerSecBefore: new Decimal(0),
      godParticles: new Decimal(0),
      multiversalRemains: new Decimal(0),
      amGainDisplayType: "",
      showMultiverse: false,
      amSoftcapStart: new Decimal(0),
      eternityBroken: false,
    };
  },
  computed: {
    amOverflowText() {
      const effect = this.antimatterPerSecBefore.log10().div(this.antimatterPerSec.log10());
      return effect.lt(5) ? `divided by ${format(this.antimatterPerSecBefore.div(this.antimatterPerSec), 2, 2)}` : `brought to the ${format(effect, 2, 2)}th root`;
    },
  },
  methods: {
    update() {
      this.shouldDisplay = player.break || !Player.canCrunch;
      if (!this.shouldDisplay) return;

      this.amGainDisplayType = player.options.amGainDisplayType;
      this.isDoomed = Pelle.isDoomed;
      this.antimatter.copyFrom(Currency.antimatter);
      this.hasRealityButton = PlayerProgress.realityUnlocked() || TimeStudy.reality.isBought;
      this.antimatterPerSec.copyFrom(Currency.antimatter.productionPerSecond);
      this.antimatterPerSecBefore.copyFrom(AntimatterDimension(1).productionBeforeSoftcaps);
      this.godParticles.copyFrom(Currency.godParticles);
      this.multiversalRemains.copyFrom(Currency.multiversalRemains);
      this.showMultiverse = PlayerProgress.multiverseUnlocked();
      this.amSoftcapStart.copyFrom(GameCache.breakEternityADSoftcap.value);
      this.eternityBroken = player.breakEternity.broken;
    },
  },
};
</script>

<template>
  <div
    v-if="shouldDisplay"
    class="c-prestige-button-container"
  >
    <div>
      You have <span class="c-game-header__antimatter">{{ format(antimatter, 2, 1) }}</span> antimatter.
      <span v-if="amGainDisplayType === 'Compact'">{{ formatGain(antimatter, antimatterPerSec, 2, 2) }}</span>
    </div>
    <div v-if="amGainDisplayType === 'Normal'">
      You are getting {{ formatGainFull(antimatter, antimatterPerSec, "antimatter", 2, 2) }}
    </div>
    <div v-if="antimatter.gte(amSoftcapStart) && eternityBroken">
      Your antimatter dimensions are overflowing the multiverse. After {{ format(amSoftcapStart, 2, 2) }}, your antimatter production is {{ amOverflowText }}!
    </div>
    <br>
    <div
      v-if="hasRealityButton"
      class="c-reality-container"
    >
      <RealityCurrencyHeader />
      <ArmageddonButton
        v-if="isDoomed"
        :is-header="true"
      />
      <RealityButton v-else />
    </div>
    <div v-else>
      <br>
      <HeaderTickspeedInfo />
    </div>
    <div v-if="showMultiverse">
      <HeaderMultiverseContainer />
    </div>
  </div>
</template>

<style scoped>
.c-reality-container {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
}

.gp-text {
  color: yellow;
}

.mv-text {
  color: var(--color-pelle--base)
}

</style>
