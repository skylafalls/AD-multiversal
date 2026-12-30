<script>
export default {
  name: "MultiverseMilestoneButton",
  props: {
    getMilestone: {
      type: Function,
      required: true
    }
  },
  data() {
    return {
      isReached: false,
    };
  },
  computed: {
    milestone() {
      return this.getMilestone();
    },
    config() {
      return this.milestone.config;
    },
    multiverses() {
      return this.config.resets;
    },
    reward() {
      const reward = this.config.reward;
      return typeof reward === "function" ? reward() : reward;
    },
    rewardClassObject() {
      return {
        "o-multiverse-milestone__reward": true,
        "o-multiverse-milestone__reward--locked": !this.isReached,
        "o-multiverse-milestone__reward--reached": this.isReached,
        "o-multiverse-milestone__reward--small-font": this.reward.length > 80
      };
    },
    activeCondition() {
      return this.config.activeCondition ? this.config.activeCondition() : null;
    },
  },
  methods: {
    update() {
      this.isReached = this.milestone.isReached;
    }
  }
};
</script>

<template>
  <div
    v-if="!config.invisible"
    class="l-multiverse-milestone"
  >
    <span class="o-multiverse-milestone__goal">
      {{ quantifyInt("Multiverse Exploration", multiverses) }}:
    </span>
    <button
      v-tooltip="activeCondition"
      :class="rewardClassObject"
    >
      {{ reward }}
    </button>
  </div>
</template>

<style scoped>

</style>
