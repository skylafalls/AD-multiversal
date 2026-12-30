<script>
export default {
  name: "BreakInfinityButton",
  data() {
    return {
      isBroken: false,
      isUnlocked: false,
    };
  },
  computed: {
    classObject() {
      return {
        "o-infinity-upgrade-btn": true,
        "o-infinity-upgrade-btn--color-2": true,
        "o-infinity-upgrade-btn--available": this.isUnlocked,
        "o-infinity-upgrade-btn--unavailable": !this.isUnlocked,
        "o-infinity-upgrade-btn--feel-eternity": true,
      };
    },
    tooltip() {
      return `Breaking eternity will disable the ${formatX(Number.MAX_VALUE, 2)} game speed hardcap and the ${format(DC.BIMAX, 2)} antimatter dimensions hardcap. Both values are softcapped beyond those points.`;
    },
    text() {
      return this.isBroken ? "ETERNITY IS BROKEN" : "BREAK ETERNITY";
    }
  },
  methods: {
    update() {
      this.isBroken = player.breakEternity.broken;
      this.isUnlocked = RemedialUpgrade(8).canBeApplied;
    },
    clicked() {
      if (!this.isBroken && this.isUnlocked) Modal.breakEternity.show();
    }
  }
};
</script>

<template>
  <button
    v-tooltip="tooltip"
    :class="classObject"
    @click="clicked"
  >
    {{ text }}
  </button>
</template>

<style scoped>

</style>
