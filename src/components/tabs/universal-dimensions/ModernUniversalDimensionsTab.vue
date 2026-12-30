<script>
import PrimaryButton from "@/components/PrimaryButton.vue";
import ModernUniversalDimensionRow from "./ModernUniversalDimensionRow.vue";

export default {
  name: "ModernUniversalDimensionsTab",
  components: {
    PrimaryButton,
    ModernUniversalDimensionRow,
  },
  data() {
    return {
      uniFragments: new Decimal(),
      fragmentGain: new Decimal(),
      conversionRate: new Decimal(),
      uniFragmentEffect: new Decimal(),
      areAutobuyersUnlocked: false,
    };
  },
  methods: {
    update() {
      this.uniFragments.copyFrom(Currency.universeFragments);
      this.fragmentGain.copyFrom(UniversalDimension(1).productionPerSecond);
      this.conversionRate.copyFrom(UniversalDimensions.conversionRate);
      this.uniFragmentEffect.copyFrom(UniversalDimensions.fragmentEffect);
    },
    maxAll() {
      UniversalDimensions.maxAll();
    },
    toggleAllAutobuyers() {
      toggleAllTimeDims();
    }
  }
};
</script>

<template>
  <div class="l-uni-dim-tab l-centered-vertical-tab">
    <div class="c-subtab-option-container">
      <PrimaryButton
        class="o-primary-btn--subtab-option"
        @click="maxAll"
      >
        Max All
      </PrimaryButton>
      <PrimaryButton
        v-if="areAutobuyersUnlocked"
        class="o-primary-btn--subtab-option"
        @click="toggleAllAutobuyers"
      >
        Toggle all autobuyers
      </PrimaryButton>
    </div>
    <div>
      <p>
        You have gained <span class="c-uni-dim-description__accent">{{ format(uniFragments, 2, 2) }}</span> universal fragments.
      </p>
      <p>
        Raised to the power of <span class="c-uni-dim-description__accent">{{ formatPow(conversionRate, 2, 3) }}</span>, translated to a <span class="c-uni-dim-description__accent">{{ formatX(uniFragmentEffect, 2, 2) }}</span> multiplier to your pre-reality game speed.
      </p>
    </div>
    <div> You are gaining {{ formatGainFull(uniFragments, fragmentGain, "universal fragments", 2, 2) }}</div>
    <div class="l-dimensions-container">
      <ModernUniversalDimensionRow
        v-for="tier in 8"
        :key="tier"
        :tier="tier"
        :are-autobuyers-unlocked="areAutobuyersUnlocked"
      />
    </div>
  </div>
</template>

<style scoped>
.c-uni-dim-description__accent {
  font-size: 3.5rem;
  color: var(--color-multiverse)
}
</style>
