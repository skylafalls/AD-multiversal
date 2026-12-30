<script>
import RemedialUpgradeButton from "./RemedialUpgradeButton.vue";

export default {
  name: "RemedialUpgradesTab",
  components: {
    RemedialUpgradeButton,
  },
  computed: {
    remedialUpgrades: () => MultiversalUpgrades.remedial,
    costScalingTooltip: () => `Prices start increasing faster above ${format(1e15)} GP and MV and scales exponentially above ${format(new Decimal(Number.MAX_VALUE), 1)} GP and MV`,
    possibleTooltip: () => `Checkered upgrades are impossible to unlock in this Multiverse. Striped upgrades are
      still possible.`,
    lockTooltip: () => `This will only function if you have not already failed the condition or
      unlocked the upgrade.`,
  },
  methods: {
    id(row, column) {
      return (row - 1) * 4 + column - 1;
    }
  }
};
</script>

<template>
  <div class="l-multiverse-upgrade-grid">
    <div class="c-reality-upgrade-infotext">
      Mouseover <i class="fas fa-question-circle" /> icons for additional information.
      <br>
      The first row of upgrades can be purchased endlessly for increasing costs
      <span :ach-tooltip="costScalingTooltip">
        <i class="fas fa-question-circle" />
      </span>
      and the rest are single-purchase.
      <br>
      Single-purchase upgrades also have requirements which, once completed, permanently unlock the ability
      to purchase the upgrades at any point.
      <span :ach-tooltip="possibleTooltip">
        <i class="fas fa-question-circle" />
      </span>
      <br>
      Locked upgrades show their requirement and effect by default; unlocked ones show
      their effect, current bonus, and cost. Hold shift to swap this behavior.
      <br>
      You can shift-click upgrades with <i class="fas fa-lock-open" /> to make the game prevent you
      from doing anything this Reality which would cause you to fail their unlock condition.
      <span :ach-tooltip="lockTooltip">
        <i class="fas fa-question-circle" />
      </span>
    </div>
    <div
      v-for="row in 2"
      :key="row"
      class="l-reality-upgrade-grid__row"
    >
      <RemedialUpgradeButton
        v-for="column in 4"
        :key="id(row, column)"
        :upgrade="remedialUpgrades[id(row, column)]"
      />
    </div>
  </div>
</template>

<style scoped>
.c-reality-upgrade-infotext {
  color: var(--color-text);
  margin: -1rem 0 1.5rem;
}

.l-multiverse-upgrade-grid {
  display: flex;
  flex-direction: column;
  width: 100%;
  margin-top: 1.2rem;
}
</style>
