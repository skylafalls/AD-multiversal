<script>
import ModalWrapperChoice from "@/components/modals/ModalWrapperChoice.vue";

export default {
  name: "BreakEternityModal",
  components: {
    ModalWrapperChoice
  },
  computed: {
    message() {
      const infinity = formatPostBreak(Number.MAX_VALUE, 2);
      return i18n("modal", PlayerProgress.eternityUnlocked() ? "breakModalTextHasEternitied" : "breakModalText",
        [infinity, [x => formatPostBreak(x, 2), Number.MAX_VALUE]], true);
    },
    topLabel() {
      return i18n("modal", "breakModalTitle");
    },
    buttonLabel() {
      return i18n("modal", "breakModalButton");
    }
  },
  methods: {
    handleYesClick() {
      breakEternity();
    }
  },
};
</script>

<template>
  <ModalWrapperChoice
    :show-cancel="false"
    @confirm="handleYesClick"
  >
    <template #header>
      You are Breaking Eternity
    </template>
    <div class="c-modal-message__text">
      Breaking Eternity will allow you to gain antimatter past {{ format("e9e15", 2, 2) }} and have a gamespeed multiplier above {{ formatX(Number.MAX_VALUE, 2, 2) }}.
      <br>
      Above those values, the resources starts getting softcapped.
      <br>
      You will gain additional God Particles and Multiversal Remains based on antimatter produced above {{ format("e9e15", 2, 2) }} while in a doomed reality.
      <br>
      It will also unlock Break Eternity Upgrades.
    </div>
    <template #confirm-text>
      Break
    </template>
  </ModalWrapperChoice>
</template>
