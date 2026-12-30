<script>
import CostDisplay from "@/components/CostDisplay";
import DescriptionDisplay from "@/components/DescriptionDisplay";
import EffectDisplay from "@/components/EffectDisplay";
import HintText from "@/components/HintText";
import PrimaryToggleButton from "@/components/PrimaryToggleButton";
import { defineComponent } from "vue";

export default defineComponent({
  name: "MultiverseUpgradeButton",
  components: {
    PrimaryToggleButton,
    DescriptionDisplay,
    EffectDisplay,
    CostDisplay,
    HintText
  },
  props: {
    upgrade: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      isAvailableForPurchase: false,
      canBeBought: false,
      isRebuyable: false,
      isBought: false,
      isPossible: false,
      isAutoUnlocked: false,
      isAutobuyerOn: false,
      canBeLocked: false,
      hasRequirementLock: false,
    };
  },
  computed: {
    config() {
      return this.upgrade.config;
    },
    classObject() {
      return {
        "c-multiverse-upgrade-btn--bought": this.isBought,
        "c-multiverse-upgrade-btn--unavailable": !this.isBought && !this.canBeBought && this.isAvailableForPurchase,
        "c-multiverse-upgrade-btn--possible": !this.isAvailableForPurchase && this.isPossible,
        "c-multiverse-upgrade-btn--locked": !this.isAvailableForPurchase && !this.isPossible,
      };
    },
    requirementConfig() {
      return {
        description: this.config.requirement
      };
    },
    canLock() {
      return this.config.canLock && !(this.isAvailableForPurchase || this.isBought);
    },
  },
  watch: {
    isAutobuyerOn(newValue) {
      Autobuyer.endgameUpgrade(this.upgrade.id).isActive = newValue;
    }
  },
  methods: {
    update() {
      const upgrade = this.upgrade;
      this.isAvailableForPurchase = upgrade.isAvailableForPurchase;
      this.canBeBought = upgrade.canBeBought;
      this.isRebuyable = upgrade.isRebuyable;
      this.isBought = !upgrade.isRebuyable && upgrade.isBought;
      this.isPossible = upgrade.isPossible;
      this.isAutoUnlocked = DivinityMilestone.ascendedSurge.isReached && !player.disablePostReality;
      this.canBeLocked = upgrade.config.canLock && !this.isAvailableForPurchase;
      this.hasRequirementLock = upgrade.hasPlayerLock;
      if (this.isRebuyable) this.isAutobuyerOn = Autobuyer.endgameUpgrade(upgrade.id).isActive;
    },
    toggleLock(upgrade) {
      if (this.isRebuyable) return;
      upgrade.toggleMechanicLock();
    }
  }
});
</script>

<template>
  <div class="l-spoon-btn-group">
    <button
      :class="classObject"
      class="l-multiverse-upgrade-btn c-multiverse-upgrade-btn"
      @click.shift.exact="toggleLock(upgrade)"
      @click.exact="upgrade.purchase()"
    >
      <HintText
        type="endgameUpgrades"
        class="l-hint-text--multiverse-upgrade c-hint-text--multiverse-upgrade"
      >
        {{ upgrade.name }}
      </HintText>
      <span>
        <DescriptionDisplay :config="config" />
        <template v-if="($viewModel.shiftDown === isAvailableForPurchase) && !isRebuyable">
          <br>
          <DescriptionDisplay
            :config="requirementConfig"
            label="Requirement:"
            class="c-multiverse-upgrade-btn__requirement"
          />
        </template>
        <template v-else>
          <EffectDisplay
            :config="config"
            br
          />
          <CostDisplay
            v-if="!isBought"
            :config="config"
            br
            name="Celestial Point"
          />
        </template>
      </span>
    </button>
    <div
      v-if="canBeLocked"
      class="o-requirement-lock"
    >
      <i
        v-if="hasRequirementLock"
        class="fas fa-lock"
      />
      <i
        v-else-if="canLock"
        class="fas fa-lock-open"
      />
    </div>
    <PrimaryToggleButton
      v-if="isRebuyable && isAutoUnlocked"
      v-model="isAutobuyerOn"
      label="Auto:"
      class="l--spoon-btn-group__little-spoon-endgame-btn o-primary-btn--multiverse-upgrade-toggle"
    />
  </div>
</template>

<style scoped>
.c-multiverse-upgrade-btn {
  text-align: center;
  font-family: Typewriter, serif;
  font-size: 1rem;
  color: var(--color-reality-dark);
  background-color: var(--color-background);
  border: var(--var-border-width, 0.2rem) solid var(--color-reality-dark);
  border-radius: var(--var-border-radius, 0.5rem);
  transition-duration: 0.15s;
  cursor: pointer;
}

.s-base--dark .c-multiverse-upgrade-btn {
  color: var(--color-reality-light);
}

.c-multiverse-upgrade-btn__requirement {
  font-weight: bold;
}

.c-multiverse-upgrade-btn:hover {
  color: black;
  background-color: var(--color-reality-light);
}

.c-multiverse-upgrade-btn--unavailable {
  color: var(--color-reality-light);
  background-color: var(--color-glyph-undo-disabled);
  cursor: default;
}

.c-multiverse-upgrade-btn--unavailable:hover {
  color: var(--color-reality-light);
  background-color: var(--color-glyph-undo-disabled);
}

.c-multiverse-upgrade-btn--useless {
  background-color: var(--color-pelle--base);
  border-color: #4a110b;
  filter: grayscale(50%);
  cursor: default;
}

.c-multiverse-upgrade-btn--useless:hover {
  color: var(--color-reality-light);
  background-color: var(--color-pelle--base);
  filter: grayscale(50%);
}

.c-multiverse-upgrade-btn--bought {
  color: var(--color-reality-light);
  background-color: var(--color-reality);
  border-color: #094e0b;
  cursor: default;
}

.c-multiverse-upgrade-btn--bought:hover {
  color: var(--color-reality-light);
  background-color: var(--color-reality);
}

.c-multiverse-upgrade-btn--possible {
  /* Text color gets inherited from other pseudo-classes; so we use !important here in order to ensure good contrast
    specifically on reality and imaginary upgrades, the only upgrades which use this and the related --locked below */
  color: black !important;
  background:
    repeating-linear-gradient(
      -45deg,
      #A2A229,
      #A2A229 3rem,
      #919122 3rem,
      #919122 6rem
    );
  cursor: default;
}

.c-multiverse-upgrade-btn--possible:hover {
  /* This is actually a solid color, but it flickers on hover if we don't make it a linear-gradient */
  background: linear-gradient(0deg, #919122, #919122);
}

.c-multiverse-upgrade-btn--locked {
  color: white !important;
  background: #952020;
  background-image:
    linear-gradient(45deg, #802222 25%, transparent 25%),
    linear-gradient(135deg, #802222 25%, transparent 25%),
    linear-gradient(45deg, transparent 75%, #802222 75%),
    linear-gradient(135deg, transparent 75%, #802222 75%);
  background-position: 0 0, 2rem 0, 2rem -2rem, 0 2rem;
  background-size: 4rem 4rem;
  cursor: default;
}

.c-multiverse-upgrade-btn--locked:hover {
  background-color: #802222;
}
</style>
