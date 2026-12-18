import fsd from "@feature-sliced/steiger-plugin";
import { defineConfig } from "steiger";

export default defineConfig([
  ...fsd.configs.recommended,
  {
    files: ["./src/widgets/game-round/**", "./src/widgets/move-editor/**"],
    rules: { "fsd/insignificant-slice": "off" },
  },
]);
