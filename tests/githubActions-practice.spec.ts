import {test, expect} from "@playwright/test";

test("kick start with playwright", async({page}) => {
    await page.goto("https://www.google.com");
    await page.getByRole('button', { name: 'Google apps' }).click();
    console.log('My first test')
})

test("kick start with playwright 2", async({page}) => {
    console.log('My second test')
    await page.goto("https://www.saucedemo.com");
    await expect(page).toHaveTitle("Swag Labs")
})

test("kick start with playwright 3", async({page}) => {
    console.log('My third test')
    await page.goto("https://www.saucedemo.com");
    console.log(await page.title())
    await expect(page).toHaveTitle("Swag Labs wrong")
    console.log("Ending Practice Test 3")
}) 