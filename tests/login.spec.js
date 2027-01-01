import { test, expect } from "@playwright/test";

test("Verify successful login with valid credentials", async ({ page }) => {
  await page.goto("https://www.saucedemo.com");
  await page.fill("#user-name", "standard_user");
  await page.fill("#password", "secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
  await expect(page.locator('[data-test="title"]')).toHaveText("Products");
  await expect(page.getByRole("form", { name: "Login" })).not.toBeVisible();
});

test("Login with invalid username", async ({ page }) => {
  await page.goto("https://www.saucedemo.com");
  await page.fill("#user-name", "invalid-user1");
  await page.fill("#password", "secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page).toHaveURL("https://www.saucedemo.com");
  await expect(page.locator('[data-test="error"]')).toHaveText(
    "Epic sadface: Username and password do not match any user in this service",
  );
  await expect(page.getByRole("form", { name: "Login" })).toBeVisible();
});

test("Login with invalid password", async ({ page }) => {
  await page.goto("https://www.saucedemo.com");
  await page.fill("#user-name", "standard_user");
  await page.fill("#password", "123456");
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page).toHaveURL("https://www.saucedemo.com");
  await expect(page.locator('[data-test="error"]')).toHaveText(
    "Epic sadface: Username and password do not match any user in this service",
  );
  await expect(page.getByRole("form", { name: "Login" })).toBeVisible();
});

test("Login with empty username", async ({ page }) => {
  await page.goto("https://www.saucedemo.com");
  await page.fill("#user-name", "");
  await page.fill("#password", "secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page).toHaveURL("https://www.saucedemo.com");
  await expect(page.locator('[data-test="error"]')).toHaveText(
    "Epic sadface: Username is required",
  );
  await expect(page.getByRole("form", { name: "Login" })).toBeVisible();
});

test("Login with empty password", async ({ page }) => {
  await page.goto("https://www.saucedemo.com");
  await page.fill("#user-name", "standard_user");
  await page.fill("#password", "");
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page).toHaveURL("https://www.saucedemo.com");
  await expect(page.locator('[data-test="error"]')).toHaveText(
    "Epic sadface: Password is required",
  );
  await expect(page.getByRole("form", { name: "Login" })).toBeVisible();
});

test("Login with empty username and password", async ({ page }) => {
  await page.goto("https://www.saucedemo.com");
  await page.fill("#user-name", "");
  await page.fill("#password", "");
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page).toHaveURL("https://www.saucedemo.com");
  await expect(page.locator('[data-test="error"]')).toHaveText(
    "Epic sadface: Username is required",
  );
  await expect(page.getByRole("form", { name: "Login" })).toBeVisible();
});

test("Login with locked out user", async ({ page }) => {
  await page.goto("https://www.saucedemo.com");
  await page.fill("#user-name", "locked_out_user");
  await page.fill("#password", "secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page).toHaveURL("https://www.saucedemo.com");
  await expect(page.locator('[data-test="error"]')).toHaveText(
    "Epic sadface: Sorry, this user has been locked out.",
  );
  await expect(page.getByRole("form", { name: "Login" })).toBeVisible();
});

test("Verify successful login with valid credentials for problem user", async ({
  page,
}) => {
  await page.goto("https://www.saucedemo.com");
  await page.fill("#user-name", "problem_user");
  await page.fill("#password", "secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
  await expect(page.locator('[data-test="title"]')).toHaveText("Products");
  await expect(page.getByRole("form", { name: "Login" })).not.toBeVisible();
});

test("Verify successful login with valid credentials for performance glitch user", async ({
  page,
}) => {
  await page.goto("https://www.saucedemo.com");
  await page.fill("#user-name", "performance_glitch_user");
  await page.fill("#password", "secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
  await expect(page.locator('[data-test="title"]')).toHaveText("Products", {
    timeout: 15000,
  });

  await expect(page.getByRole("form", { name: "Login" })).not.toBeVisible();
});

test("Verify successful login with valid credentials for error user", async ({
  page,
}) => {
  await page.goto("https://www.saucedemo.com");
  await page.fill("#user-name", "error_user");
  await page.fill("#password", "secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
  await expect(page.locator('[data-test="title"]')).toHaveText("Products");
  await expect(page.getByRole("form", { name: "Login" })).not.toBeVisible();
});

test("Verify successful login with valid credentials for visual", async ({
  page,
}) => {
  await page.goto("https://www.saucedemo.com");
  await page.fill("#user-name", "visual_user");
  await page.fill("#password", "secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
  await expect(page.locator('[data-test="title"]')).toHaveText("Products");
  await expect(page.getByRole("form", { name: "Login" })).not.toBeVisible();
});
