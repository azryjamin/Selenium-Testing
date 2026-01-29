import { Builder, By, until } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome.js";

async function runTest() {
  let options = new chrome.Options();
  // options.addArguments("--headless=new"); // enable if you want headless
  let driver = await new Builder()
    .forBrowser("chrome")
    .setChromeOptions(options)
    .build();

  try {
    // ✅ Open login page
    await driver.get("https://scdazsg-iac-dev-app-01.azurewebsites.net/login");

    // ✅ Wait for username input and type value
    let username = await driver.wait(
      until.elementLocated(By.xpath("//input[@placeholder='Enter Username']")),
      10000
    );
    await username.sendKeys("azryjamin97@gmail.com");

    // ✅ Wait for password input and type value
    let password = await driver.findElement(
      By.xpath("//input[@placeholder='Enter Password']"))
    ;
    await password.sendKeys("bJ&U^r8a92ZC");

    // ✅ Click Login button
    let loginBtn = await driver.findElement(
      By.xpath("//button[contains(text(),'Login')]")
    );
    await loginBtn.click();

    console.log("✅ Login attempted... waiting for topbar logo");

    // ✅ Verify login by waiting for the topbar logo to appear
    //let logo = await driver.wait(
      //until.elementLocated(
        //By.css("body > app-root > app-layout > div > app-topbar > div > a > img")
      //),
      //10000
    //);

    let isDisplayed = await logo.isDisplayed();
    if (isDisplayed) {
      console.log("🎉 Login successful! Topbar logo is visible.");
    } else {
      console.log("⚠️ Logo element found but not visible.");
    }

  } catch (err) {
    console.error("❌ Test Failed:", err);
  } finally {
    await driver.quit();
  }
}

runTest();
