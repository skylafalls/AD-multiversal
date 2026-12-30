<script>
export default {
  name: "MultiverseButton",
  data() {
    return {
      currentGP: new Decimal(0),
      currentMR: new Decimal(0),
      gainedGP: new Decimal(0),
      gainedMR: new Decimal(0),
      canReset: false,
      isDoomed: false,
      hover: false,
      headerTextColored: true,
    };
  },
  computed: {
    buttonClassObject() {
      return {
        "o-infinity-button--unavailable": !this.canReset,
        "o-pelle-disabled-pointer": this.creditsClosed
      };
    },
    // Show IP/min below this threshold, color the IP number above it
    rateThreshold: () => Number.MAX_VALUE,
    textInfo() {
      return ``;
    }
  },
  methods: {
    update() {
      this.canReset = Multiverse.canReset();
      this.currentGP.copyFrom(Currency.godParticles);
      this.currentMR.copyFrom(Currency.multiversalRemains);
      this.gainedGP.copyFrom(Multiverse.godParticleGain);
      this.gainedMR.copyFrom(Multiverse.remainsGain);
      this.isDoomed = Pelle.isDoomed;
    },
    /**
     *
     * @param {"godParticle" | "remains"} type
     */
    amountStyle(type) {
      const current = type === "godParticle" ? this.currentGP: this.currentMR;
      const gained = type === "godParticle" ? this.currentGP : this.currentMR;
      if (!this.headerTextColored || current.lt(this.rateThreshold)) return {
        "transition-duration": "0s"
      };
      if (this.hover) return {
        color: "black",
        "transition-duration": "0.2s"
      };

      // Dynamically generate red-text-green based on the CSS entry for text color, returning a raw 6-digit hex color
      // code. stepRGB is an array specifying the three RGB codes, which are then interpolated between in order to
      // generate the final color; only ratios between 0.9-1.1 give a color gradient
      const textHexCode = getComputedStyle(document.body).getPropertyValue("--color-text").split("#")[1];
      const stepRGB = [
        [255, 0, 0],
        [
          parseInt(textHexCode.substring(0, 2), 16),
          parseInt(textHexCode.substring(2, 4), 16),
          parseInt(textHexCode.substring(4), 16)
        ],
        [0, 255, 0]
      ];
      const ratio = gained.max(1).log10().div(current.max(1).log10());
      const interFn = index => {
        if (ratio.lt(0.9)) return stepRGB[0][index];
        if (ratio.lt(1)) {
          const r = ratio.sub(0.9).mul(10);
          return Decimal.round(new Decimal(1).sub(r).mul(stepRGB[0][index]).add(r.mul(stepRGB[1][index])));
        }
        if (ratio.lt(1.1)) {
          const r = ratio.sub(1).mul(10);
          return Decimal.round(new Decimal(1).sub(r).mul(stepRGB[1][index]).add(r.mul(stepRGB[2][index])));
        }
        return stepRGB[2][index];
      };
      const rgb = [interFn(0), interFn(1), interFn(2)];
      return {
        color: `rgb(${rgb.join(",")})`,
        "transition-duration": "0.2s"
      };
    },
    explore() {
      if (!Multiverse.canReset()) return;
      Multiverse.manualReset();
    }
  },
};
</script>

<template>
  <button
    :class="buttonClassObject"
    class="o-prestige-button o-multiverse-button"
    @click="explore"
    @mouseover="hover = true"
    @mouseleave="hover = false"
  >
    <!-- Cannot explore, outside Pelle -->
    <template v-if="!canReset && !isDoomed">
      Enter a doomed reality to explore the multiverse
    </template>

    <!-- Cannot explore, insidePelle -->
    <template v-else-if="!canReset && isDoomed">
      Reach {{ quantify("Antimatter", "e9e15") }} to scatter the multiverse
    </template>

    <!-- Can explore -->
    <template v-else>
      Scatter the Multiverse for <span :style="amountStyle">{{ format(gainedGP, 2, 2) }}</span>
      {{ pluralize("God Particle", gainedGP) }} and <span :style="amountStyle('remains')">{{ format(gainedMR, 2, 2) }}</span>
      {{ pluralize("Multiversal Remain", gainedMR) }}
    </template>
  </button>
</template>

<style scoped>

</style>
