<script>
import EPMultiplierButton from "./EPMultiplierButton.vue";
import BreakEternityUpgradeButton from "./BreakEternityUpgradeButton.vue";
import BreakEternityButton from "./BreakEternityButton.vue";

export default {
  name: "BreakEternityTab",
  components: {
    BreakEternityUpgradeButton,
    BreakEternityButton,
    EPMultiplierButton
  },
  data() {
    return {
      isUnlocked: false
    };
  },
  computed: {
    grid() {
      return [
        [
          BreakEternityUpgrade.memoryChunksMult,
          BreakEternityUpgrade.tickspeedSoftcapIncrease,
          BreakEternityUpgrade.dtFromUniFragments
        ],
        [
          BreakEternityUpgrade.imaginaryCapFromTickspeed,
          BreakEternityUpgrade.realityCapFromEternities,
          BreakEternityUpgrade.dimBoostTickspeedSoftcapIncrease,
        ],
      ];
    },
  },
  methods: {
    update() {
      this.isUnlocked = RemedialUpgrade(8).canBeApplied;
    },
    formatPostBreak
  }
};
</script>

<template>
  <div>
    <div v-if="!isUnlocked">
      Unlock Remedial Upgrade 8 to Break Eternity.
    </div>
    <BreakEternityButton class="l-break-infinity-tab__break-btn" />
    <div v-if="isUnlocked" class="l-eternity-upgrades-grid">
      <div
        v-for="(row, i) in grid"
        :key="i"
        class="l-eternity-upgrades-grid__row"
      >
        <BreakEternityUpgradeButton
          v-for="upgrade in row"
          :key="upgrade.id"
          :upgrade="upgrade"
          class="l-eternity-upgrades-grid__cell"
        />
      </div>
      <EPMultiplierButton />
      <div>
        <br>
        The cost for the EP exponent upgrade starts rising faster above {{ formatInt(1000) }} purchases, but so does the effect.
      </div>
    </div>
  </div>
</template>

<style scoped>
.l-eternity-upgrades-grid {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 1rem;
}

.l-eternity-upgrades-grid__row {
  display: flex;
  flex-direction: row;
}

.l-eternity-upgrades-grid__cell {
  margin: 0.5rem 0.8rem;
}
</style>
