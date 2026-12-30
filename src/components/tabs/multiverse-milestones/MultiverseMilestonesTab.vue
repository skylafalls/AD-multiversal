<script>
import MultiverseMilestoneButton from "./MultiverseMilestoneButton.vue";

export default {
  name: "MultiverseMilestonesTab",
  components: {
    MultiverseMilestoneButton
  },
  data() {
    return {
      multiverseCount: new Decimal(),
    };
  },
  computed: {
    milestones() {
      return Object.values(GameDatabase.multiversal.milestones)
        .toSorted((a, b) => a.resets - b.resets)
        .map(config => new MultiverseMilestoneState(config));
    },
    rows() {
      return Math.ceil(this.milestones.length / 3);
    }
  },
  methods: {
    update() {
      this.multiverseCount.copyFrom(Currency.multiverses.value.floor());
    },
    getMilestone(row, column) {
      return () => this.milestones[(row - 1) * 3 + column - 1];
    }
  }
};
</script>

<template>
  <div class="l-eternity-milestone-grid">
    <div>You have explored {{ quantify("Multiverse", multiverseCount) }}.</div>
    <div
      v-for="row in rows"
      :key="row"
      class="l-eternity-milestone-grid__row"
    >
      <MultiverseMilestoneButton
        v-for="column in 3"
        :key="row * 3 + column"
        :get-milestone="getMilestone(row, column)"
        class="l-eternity-milestone-grid__cell"
      />
    </div>
  </div>
</template>

<style scoped>

</style>
