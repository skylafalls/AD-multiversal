<script>
import GenericDimensionRowText from "@/components/GenericDimensionRowText.vue";
import PrimaryButton from "@/components/PrimaryButton.vue";
import PrimaryToggleButton from "@/components/PrimaryToggleButton.vue";
import { defineComponent } from "vue";

export default defineComponent({
  name: "ModernUniversalDimensionRow",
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
        return `Cost: ${format(this.cost, 2)} GP`;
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
    class="c-dimension-row l-dimension-row-uni-dim l-dimension-single-row"
  >
    <GenericDimensionRowText
      :tier="tier"
      :name="name"
      :multiplier-text="formatX(multiplier, 2, 1)"
      :amount="amount"
      :production="production"
    />
    <div class="l-dim-row-multi-button-container c-modern-dim-tooltip-container">
      <div class="c-modern-dim-purchase-count-tooltip">
        <span v-html="tooltipContents" />
      </div>
      <PrimaryButton
        :enabled="isAvailableForPurchase"
        class="o-primary-btn--buy-td o-primary-btn o-primary-btn--new o-primary-btn--buy-dim"
        :class="{ 'l-dim-row-small-text': hasLongText }"
        @click="buyUniversalDimension"
      >
        {{ formattedCost }}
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

<style scoped>
.c-modern-dim-tooltip-container .c-modern-dim-purchase-count-tooltip {
  position: absolute;
  width: 20rem;
  top: 50%;
  font-size: 1.3rem;
  line-height: 1.6rem;
  color: white;
  background: black;
  border: 0.1rem solid var(--color-text);
  border-radius: var(--var-border-width, 0.5rem);
  /* Buttons are 40rem wide, tooltip is 20rem */
  transform: translate(calc(-175% - 1rem), -50%);
  padding: 0.5rem;
  visibility: hidden;
}
</style>
