// @ts-check
import { test, expect } from '@playwright/test';
import * as allure from "allure-js-commons";

test('has title', async ({ page }) => {

  await allure.epic("Web interface");
  await allure.feature("Essential features");
  await allure.story("Authentication");

  await page.goto('/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Equipment Buy-Score System/);
});
