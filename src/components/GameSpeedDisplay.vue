<script>
export default {
  name: "GameSpeedDisplay",
  props: {
  },
  data() {
    return {
      baseSpeedNoSoftcap: new Decimal(),
      baseSpeed: new Decimal(),
      pulsedSpeed: new Decimal(),
      realBaseSpeed: new Decimal(),
      hasSeenAlteredSpeed: false,
      hasSeenAlteredRealSpeed: false,
      isStopped: false,
      isEC12: false,
      isPulsing: false,
      softcapStart: new Decimal(),
    };
  },
  computed: {
    baseSpeedText() {
      if (this.isStopped) {
        return "Stopped (storing real time)";
      }
      const speed = this.formatNumber(this.baseSpeed);
      if (this.isEC12) {
        return `${speed} (fixed)`;
      }
      return `${speed}`;
    },
    realSpeedText() {
      const speed = this.formatNumber(this.baseSpeed);
      return `${speed}`;
    },
    pulseSpeedText() {
      return `${this.formatNumber(this.pulsedSpeed)}`;
    },
    baseText() {
      if (!this.hasSeenAlteredSpeed) return null;
      return this.baseSpeed.eq(1)
        ? "The game is running at normal speed."
        : `Game speed is altered: ${this.baseSpeedText}`;
    },
    realText() {
      if (!this.hasSeenAlteredRealSpeed) return null;
      return this.realBaseSpeed.eq(1)
        ? "The game is running at normal real speed."
        : `Real speed is altered: ${this.realSpeedText}`;
    },
    softcapText() {
      if (!this.baseSpeed.gte(this.softcapStart)) return null;
      const before = this.baseSpeedNoSoftcap;
      const after = this.baseSpeed;
      const effect = before.log10().div(after.log10());
      const effectText = effect.lt(3) ? `divided by ${format(before.div(after), 2, 2)}` : `brought to the ${format(effect, 2, 3)}th root`
      return `Due to temporal anomolies at ${format(this.softcapStart, 2, 2)}, your game speed is ${effectText}!`;
    }
  },
  methods: {
    update() {
      this.baseSpeedNoSoftcap = getGameSpeedupFactor([GAME_SPEED_EFFECT.FIXED_SPEED, GAME_SPEED_EFFECT.TIME_GLYPH, GAME_SPEED_EFFECT.BLACK_HOLE,
      GAME_SPEED_EFFECT.TIME_STORAGE, GAME_SPEED_EFFECT.SINGULARITY_MILESTONE]);
      this.baseSpeed = getGameSpeedupFactor();
      this.pulsedSpeed = getGameSpeedupForDisplay();
      this.hasSeenAlteredSpeed = PlayerProgress.seenAlteredSpeed();
      this.isStopped = Enslaved.isStoringRealTime;
      this.isEC12 = EternityChallenge(12).isRunning;
      this.isPulsing = this.baseSpeed.neq(this.pulsedSpeed) && Enslaved.canRelease(true);
      this.softcapStart.copyFrom(gameSpeedupSoftcapFactor().start);
    },
    formatNumber(num) {
      if (num.gte(0.001) && num.lt(1e4) && num.neq(1)) {
        return format(num, 3, 3);
      }
      if (num.lt(0.001)) {
        return `${formatInt(1)} / ${format(Decimal.div(1, num), 2)}`;
      }
      return `${format(num, 2)}`;
    }
  }
};
</script>

<template>
  <span class="c-gamespeed">
    <span>
      {{ baseText }}
      {{ realText }}
      <p v-if="baseSpeed.gte(softcapStart)">{{ softcapText }}</p>
    </span>
    <span v-if="isPulsing">(<i class="fas fa-expand-arrows-alt u-fa-padding" /> {{ pulseSpeedText }})</span>
  </span>
</template>

<style scoped>
.c-gamespeed {
  font-weight: bold;
  color: var(--color-text);
}
</style>
