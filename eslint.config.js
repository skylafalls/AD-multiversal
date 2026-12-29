import vueEslint from "eslint-plugin-vue";
import e18e from "@e18e/eslint-plugin";
import oxlint from "eslint-plugin-oxlint";
import { defineConfig } from "eslint/config";

const config = defineConfig(
  vueEslint.configs["flat/vue2-recommended"],
  e18e.configs.recommended,
  oxlint.buildFromOxlintConfigFile("./.oxlintrc.json"),
);

export default config;
