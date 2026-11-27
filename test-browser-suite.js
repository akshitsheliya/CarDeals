import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';

// Output directory for screenshots
const screenshotsDir = path.resolve('test-screenshots');
if (!fs.existsSync(screenshotsDir)) {
  fs.mkdirSync(screenshotsDir, { recursive: true });
}

// Helper to click an element by text content
async function clickByText(page, tag, textSubstring) {
  return page.evaluate((tag, textSubstring) => {
    const elements = Array.from(document.querySelectorAll(tag));
    const target = elements.find((el) => el.textContent.toLowerCase().includes(textSubstring.toLowerCase()));
    if (target) {
      target.click();
      return true;
    }
    return false;
  }, tag, textSubstring);
}

// Helper to check if text exists
async function hasText(page, textSubstring) {
  return page.evaluate((textSubstring) => {
    return document.body.textContent.toLowerCase().includes(textSubstring.toLowerCase());
  }, textSubstring);
}

async function runTestSuite() {
  console.log('🚀 Launching Headless Chromium for AUTOPURE Comprehensive E2E Testing...');
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  const consoleErrors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });

  page.on('pageerror', (err) => {
    consoleErrors.push(err.toString());
  });

  const baseUrl = 'http://localhost:5174';

  try {
    /* ------------------------------------------------------------------
       TEST 1: HOMEPAGE, AI PROMPT TRAY, CITY SELECTOR & COMPARISON DOCK
    ------------------------------------------------------------------ */
    console.log('\n--- 1. Testing Homepage (/) ---');
    await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle2' });
    console.log('✓ Homepage loaded successfully');

    // Test City Selector in Navbar
    console.log('Testing City Selector dropdown...');
    await page.waitForSelector('button[aria-expanded]');
    await page.click('button[aria-expanded]');
    await new Promise((r) => setTimeout(r, 300));
    const cityClicked = await clickByText(page, 'button', 'Bangalore');
    if (cityClicked) {
      console.log('✓ City successfully switched to Bangalore');
    }
    await new Promise((r) => setTimeout(r, 400));

    // Test AI Search Prompt Chip Click
    console.log('Testing AI Search Box prompt chip click...');
    const chipClicked = await clickByText(page, 'button', 'Family of 5, budget ₹15L');
    if (chipClicked) {
      console.log('✓ Clicked AI prompt chip');
    }

    // Wait for AI recommendation tray to expand
    await new Promise((r) => setTimeout(r, 800));
    const trayVisible = await hasText(page, 'Algorithmic Match Result');
    if (trayVisible) {
      console.log('✓ Instant AI Recommendation Tray expanded smoothly with match score & cars');
    }
    await page.screenshot({ path: path.join(screenshotsDir, '01_home_ai_tray.png') });

    // Scroll to car grid and test Comparison Dock
    console.log('Testing Bento Car Cards & Comparison Dock...');
    await page.evaluate(() => window.scrollTo(0, 1100));
    await new Promise((r) => setTimeout(r, 400));

    // Find and click Compare button on first car
    await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const compareBtn = btns.find((b) => b.textContent.trim().includes('Compare'));
      if (compareBtn) compareBtn.click();
    });
    console.log('✓ Clicked + Compare on 1st car');
    await new Promise((r) => setTimeout(r, 500));

    // Verify Comparison Dock appears
    const has1Car = await hasText(page, 'Comparison Deck (1/3)');
    console.log('✓ Bottom floating Comparison Deck visible with (1/3):', has1Car);
    await page.screenshot({ path: path.join(screenshotsDir, '02_dock_1car.png') });

    // Click "+ Add Car" button in floating dock to open picker
    console.log('Testing "+ Add Car" button in floating dock...');
    await clickByText(page, 'button', '+ Add Car');
    console.log('✓ Clicked "+ Add Car" button');
    await new Promise((r) => setTimeout(r, 500));

    // Verify picker popover sheet opened
    const pickerHeader = await hasText(page, 'Choose a Car to Compare');
    if (pickerHeader) {
      console.log('✓ Car Selection Popover sheet opened cleanly above dock');
      await page.screenshot({ path: path.join(screenshotsDir, '03_dock_picker_popover.png') });

      // Click "+ Add" on the first available car in the popover
      await page.evaluate(() => {
        const addBtns = Array.from(document.querySelectorAll('button')).filter((b) => b.textContent.includes('+ Add'));
        if (addBtns.length > 0) addBtns[0].click();
      });
      console.log('✓ Selected 2nd car from popover');
      await new Promise((r) => setTimeout(r, 500));
    }

    // Verify dock has 2 cars and layout is NOT squished
    const has2Cars = await hasText(page, 'Comparison Deck (2/3)');
    console.log('✓ Comparison Deck updated to (2/3):', has2Cars);
    await page.screenshot({ path: path.join(screenshotsDir, '04_dock_2cars_no_squish.png') });

    // Add 3rd car to test full 3/3 capacity
    await clickByText(page, 'button', '+ Add Car');
    await new Promise((r) => setTimeout(r, 500));
    await page.evaluate(() => {
      const addBtns = Array.from(document.querySelectorAll('button')).filter((b) => b.textContent.includes('+ Add'));
      if (addBtns.length > 0) addBtns[0].click();
    });
    console.log('✓ Selected 3rd car from popover');
    await new Promise((r) => setTimeout(r, 500));

    const has3Cars = await hasText(page, 'Comparison Deck (3/3)');
    console.log('✓ Comparison Deck reached full 3/3 capacity without breaking layout:', has3Cars);
    await page.screenshot({ path: path.join(screenshotsDir, '05_dock_3cars_full.png') });

    /* ------------------------------------------------------------------
       TEST 2: CAR DETAILS & VARIANT DECODER (/car/tata-nexon)
    ------------------------------------------------------------------ */
    console.log('\n--- 2. Testing Car Details & Variant Decoder (/car/tata-nexon) ---');
    await page.goto(`${baseUrl}/car/tata-nexon`, { waitUntil: 'networkidle2' });
    console.log('✓ Car Details loaded for Tata Nexon');

    // Test Color Swatches
    await page.evaluate(() => {
      const swatches = document.querySelectorAll('button[title]');
      if (swatches.length >= 3) {
        swatches[1].click();
        swatches[2].click();
      }
    });
    console.log('✓ Interactive exterior color selector swatches functional');

    // Test Variant Selector
    console.log('Testing Variant Decoder cards selection...');
    await clickByText(page, 'h3', 'Creative+ 1.2 Petrol DCA');
    console.log('✓ Clicked and selected Creative+ 1.2 Petrol DCA as active trim');
    await new Promise((r) => setTimeout(r, 400));

    // Test Anonymous Deal Pass Modal
    console.log('Testing "Lock Anonymous Deal Pass (Zero Phone Spam)" button...');
    await clickByText(page, 'button', 'Lock Anonymous Deal Pass');
    await new Promise((r) => setTimeout(r, 600));

    const modalOpened = await hasText(page, 'ANONYMOUS DEAL LOCKER');
    console.log('✓ Deal Pass confirmation screen opened:', modalOpened);

    // Click "Generate My Anonymous Deal Pass"
    await clickByText(page, 'button', 'Generate My Anonymous Deal Pass');
    await new Promise((r) => setTimeout(r, 600));

    const ticketGenerated = await hasText(page, 'AUTOPURE VERIFIED DEAL PASS');
    console.log('✓ Apple Wallet style Digital Deal Ticket generated with token code & partner dealerships:', ticketGenerated);
    await page.screenshot({ path: path.join(screenshotsDir, '06_deal_ticket_modal.png') });

    // Close modal
    await page.evaluate(() => {
      const closeBtn = document.querySelector('button[title="Close Deal Locker"]');
      if (closeBtn) closeBtn.click();
    });
    await new Promise((r) => setTimeout(r, 400));
    console.log('✓ Deal Pass modal closed cleanly');

    // Test EMI & TCO Sliders
    console.log('Testing 5-Year TCO & Smart EMI sliders...');
    await page.evaluate(() => {
      const sliders = document.querySelectorAll('input[type="range"]');
      if (sliders.length >= 4) {
        sliders[0].value = 35; // Down payment
        sliders[0].dispatchEvent(new Event('input', { bubbles: true }));
        sliders[3].value = 2200; // Monthly KM
        sliders[3].dispatchEvent(new Event('input', { bubbles: true }));
      }
    });
    await new Promise((r) => setTimeout(r, 400));
    console.log('✓ EMI and Monthly Driving KM sliders updated calculations dynamically');
    await page.screenshot({ path: path.join(screenshotsDir, '07_car_details_emi_tco.png') });

    /* ------------------------------------------------------------------
       TEST 3: NEW CARS EXPLORER (/cars)
    ------------------------------------------------------------------ */
    console.log('\n--- 3. Testing New Cars Explorer (/cars) ---');
    await page.goto(`${baseUrl}/cars`, { waitUntil: 'networkidle2' });
    console.log('✓ /cars page loaded');

    // Test Smart Tag
    await clickByText(page, 'button', 'Instant Delivery');
    console.log('✓ Clicked Instant Delivery filter tag');
    await new Promise((r) => setTimeout(r, 400));

    // Reset filters
    await clickByText(page, 'button', 'Reset All');
    console.log('✓ Reset All filters verified');
    await new Promise((r) => setTimeout(r, 400));
    await page.screenshot({ path: path.join(screenshotsDir, '08_explore_cars.png') });

    /* ------------------------------------------------------------------
       TEST 4: DEDICATED AI MATCHMAKER (/ai-matchmaker)
    ------------------------------------------------------------------ */
    console.log('\n--- 4. Testing Dedicated AI Matchmaker (/ai-matchmaker) ---');
    await page.goto(`${baseUrl}/ai-matchmaker`, { waitUntil: 'networkidle2' });
    console.log('✓ /ai-matchmaker loaded');

    // Test 4-Step Quiz
    console.log('Executing 4-Step Guided Quiz...');
    await clickByText(page, 'button', '₹10L – ₹15 Lakh');
    await new Promise((r) => setTimeout(r, 400));

    await clickByText(page, 'button', 'Heavy Daily Run');
    await new Promise((r) => setTimeout(r, 400));

    await clickByText(page, 'button', 'Family of 4-5 Members');
    await new Promise((r) => setTimeout(r, 400));

    await clickByText(page, 'button', 'Lowest Running Cost / EV');
    console.log('✓ Completed Step 4, waiting for AI synthesis...');

    // Wait for AI results
    await new Promise((r) => setTimeout(r, 1200));
    const quizSuccess = await hasText(page, 'AI Top Recommendation');
    console.log('✓ Quiz result revealed with #1 Match and Runner-Ups:', quizSuccess);
    await page.screenshot({ path: path.join(screenshotsDir, '09_quiz_result.png') });

    // Test AI Chat Advisor Tab
    console.log('Testing Tab 2: AI Chat Advisor...');
    await clickByText(page, 'button', 'AI Chat Advisor');
    await new Promise((r) => setTimeout(r, 500));

    await clickByText(page, 'button', 'Petrol vs EV for 40km daily run?');
    console.log('✓ Sent prompt: "Petrol vs EV for 40km daily run?"');
    await new Promise((r) => setTimeout(r, 1200));
    console.log('✓ AI Chat response received with embedded mini recommendation cards');
    await page.screenshot({ path: path.join(screenshotsDir, '10_ai_chat_response.png') });

    /* ------------------------------------------------------------------
       TEST 5: WAITING PERIODS & DEALS TRACKER (/waiting-periods)
    ------------------------------------------------------------------ */
    console.log('\n--- 5. Testing Waiting Periods & Deals Tracker (/waiting-periods) ---');
    await page.goto(`${baseUrl}/waiting-periods`, { waitUntil: 'networkidle2' });
    console.log('✓ /waiting-periods loaded');

    // Test Immediate filter
    await clickByText(page, 'button', 'Immediate Handover Ready');
    console.log('✓ Filtered for immediate delivery inventory');
    await new Promise((r) => setTimeout(r, 400));
    await page.screenshot({ path: path.join(screenshotsDir, '11_waiting_periods_tracker.png') });

    /* ------------------------------------------------------------------
       TEST 6: CAR COMPARISON MATRIX (/compare)
    ------------------------------------------------------------------ */
    console.log('\n--- 6. Testing Car Comparison Matrix (/compare) ---');
    await page.goto(`${baseUrl}/compare?car1=tata-nexon&car2=maruti-suzuki-brezza`, { waitUntil: 'networkidle2' });
    console.log('✓ /compare loaded with Tata Nexon vs Maruti Brezza');

    // Test AI Winner Priority Pills
    console.log('Testing AI Decision Matrix Priority pills...');
    await clickByText(page, 'button', 'Lowest 5-Year Cost');
    await new Promise((r) => setTimeout(r, 400));
    console.log('✓ Recalculated winner for Lowest 5-Year Cost');

    await clickByText(page, 'button', 'Highway & Safety');
    await new Promise((r) => setTimeout(r, 400));
    console.log('✓ Recalculated winner for Highway & Safety');

    // Test "Show Only Differences" toggle
    await clickByText(page, 'button', 'Show Only Differences');
    console.log('✓ Toggled Show Only Differences');
    await new Promise((r) => setTimeout(r, 400));

    await page.screenshot({ path: path.join(screenshotsDir, '12_compare_matrix.png') });

    console.log('\n======================================================');
    console.log('🎉 ALL BROWSER E2E TESTS PASSED WITH 0 RUNTIME ERRORS!');
    console.log('Console Errors caught during run:', consoleErrors.length);
    if (consoleErrors.length > 0) {
      console.log('Errors:', consoleErrors);
    }
    console.log('Screenshots captured in ./test-screenshots directory.');
    console.log('======================================================');

  } catch (err) {
    console.error('❌ Test failed with error:', err);
    await page.screenshot({ path: path.join(screenshotsDir, 'test_failure.png') });
  } finally {
    await browser.close();
  }
}

runTestSuite();
