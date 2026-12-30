<script>
import GenericDimensionRowText from "@/components/GenericDimensionRowText.vue";
import PrimaryButton from "@/components/PrimaryButton.vue";
import PrimaryToggleButton from "@/components/PrimaryToggleButton.vue";
import { defineComponent } from "vue";

export default defineComponent({
  name: "ClassicUniversalDimensionRow",
  components: {
    GenericDimensionRowText,
    PrimaryButton,
    PrimaryToggleButton
  },
  props: {
    tier: {
      type: Number,
      required: true
    },
    areAutobuyersUnlocked: {
      type: Boolean,
      required: true
    }
  },
  data() {
    return {
      multiplier: new Decimal(0),
      amount: new Decimal(0),
      bought: new Decimal(0),
      production: new Decimal(0),
      cost: new Decimal(0),
      isAvailableForPurchase: false,
      isAutobuyerOn: false,
    };
  },
  computed: {
    shiftDown() {
      return ui.view.shiftDown;
    },
    name() {
      return `${UniversalDimension(this.tier).shortDisplayName} Universal Dimension`;
    },
    tooltipContents() {
      return `Purchased ${quantifyInt("time", this.bought, 2, this.bought.gte(1e6) ? 2 : 0)}`;
    },
    formattedCost() {
      if (this.showCostTitle) {
        return `Cost: ${format(this.cost, 2)} ${pluralize("God Particle", this.cost)}`;
      }
      return `Cost: ${format(this.cost, 2, 2)}`;
    },
    hasLongText() {
      return this.formattedCost.length > 20;
    },
    showCostTitle() {
      return this.cost.max(1).log10().lte(1e6);
    },
  },
  methods: {
    update() {
      const tier = this.tier;
      const dimension = UniversalDimension(tier);
      this.isUnlocked = dimension.isUnlocked;
      this.multiplier.copyFrom(dimension.multiplier);
      this.amount.copyFrom(dimension.amount);
      this.bought.copyFrom(dimension.bought);
      if (tier < 8) {
        this.production.copyFrom(UniversalDimension(tier + 1).productionPerSecond);
      }
      this.cost.copyFrom(dimension.cost);
      this.isAvailableForPurchase = dimension.isAvailableForPurchase;
    },
    buyUniversalDimension() {
      UniversalDimension(this.tier).buySingle();
    },
    buyMaxUniversalDimension() {
      UniversalDimension(this.tier).buyMax();
    },
  }
});
</script>

<template>
  <div
    class="c-dimension-row l-dimension-single-row"
    :class="{ 'c-dim-row--not-reached': !isUnlocked && !requirementReached }"
  >
    <GenericDimensionRowText
      :tier="tier"
      :name="name"
      :multiplier-text="formatX(multiplier, 2, 1)"
      :amount="amount"
      :production="production"
    />
    <div class="l-dim-row-multi-button-container">
      <PrimaryButton
        :enabled="isAvailableForPurchase"
        class="o-primary-btn--buy-td o-primary-btn--buy-dim c-dim-tooltip-container"
        :class="{ 'l-dim-row-small-text': hasLongText }"
        @click="buyUniversalDimension"
      >
        {{ formattedCost }}
        <div class="c-dim-purchase-count-tooltip">
          <span v-html="tooltipContents" />
        </div>
      </PrimaryButton>
      <PrimaryToggleButton
        v-if="areAutobuyersUnlocked"
        v-model="isAutobuyerOn"
        class="o-primary-btn--buy-td-auto"
        :label="auto"
      />
      <PrimaryButton
        v-else
        :enabled="isAvailableForPurchase"
        class="o-primary-btn--buy-td-auto"
        @click="buyMaxUniversalDimension"
      >
        Buy Max
      </PrimaryButton>
    </div>
  </div>
</template>
