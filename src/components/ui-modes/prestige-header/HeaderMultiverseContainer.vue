<script>
import MultiverseButton from "./MultiverseButton.vue";

export default {
  name: "HeaderMultiverseContainer",
  components: {
    MultiverseButton,
  },
  data() {
    return {
      showContainer: false,
      currentGP: new Decimal(0),
      currentMR: new Decimal(0),
    };
  },
  methods: {
    update() {
      this.showContainer = PlayerProgress.multiverseUnlocked();
      this.currentGP.copyFrom(Currency.godParticles);
      this.currentMR.copyFrom(Currency.multiversalRemains);
    },
  },
};
</script>

<template>
  <div
    v-if="showContainer"
    class="c-prestige-button-container"
  >
    <div class="c-infinity-points">
      You have
      <span class="c-game-header__gp-amount">{{ format(currentGP, 2) }}</span>
      {{ pluralize("God Particle", currentGP) }} and <span class="c-game-header__mr-amount">{{ format(currentMR, 2) }}</span> Multiversal Remains.
    </div>
    <MultiverseButton />
  </div>
</template>

<style scoped>
.c-infinity-points {
  font-size: 1.2rem;
  padding-bottom: 0.5rem;
}
</style>
