<script>
import ClassicUniversalDimensionsTab from "./ClassicUniversalDimensionsTab";
import ModernUniversalDimensionsTab from "./ModernUniversalDimensionsTab";

export default {
  name: "UniversalDimensionsTab",
  components: {
    ClassicUniversalDimensionsTab,
    ModernUniversalDimensionsTab
  },
  computed: {
    activeComponent() {
      return this.$viewModel.newUI
        ? "ModernUniversalDimensionsTab"
        : "ClassicUniversalDimensionsTab";
    }
  }
};
</script>

<template>
  <component :is="activeComponent" />
</template>
