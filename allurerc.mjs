import { defineConfig } from "allure";
import { env } from "node:process";

const testEnv = env.TEST_ENV || "qa";

export default defineConfig({
  name: `Equipment Buy Automation - ${testEnv.toUpperCase()}`,

  output: `./reports/allure`,
  open: true,

  historyPath: "./test-history/allure-history.jsonl",
  appendHistory: true,
  historyLimit: 20,
});