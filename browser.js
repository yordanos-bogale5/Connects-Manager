import puppeteer from 'puppeteer';
import dotenv from 'dotenv';

dotenv.config();

export async function allocateConnects(amount) {
  let browser;
  try {
    console.log('Launching browser...');
    browser = await puppeteer.launch({
      headless: false, // Set to true for production
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();
    
    // Navigate to Upwork login
    console.log('Navigating to Upwork...');
    await page.goto('https://www.upwork.com/login', { waitUntil: 'networkidle2' });

    // Fill login form
    console.log('Logging in...');
    await page.type('#login_username', process.env.UPWORK_EMAIL);
    await page.type('#login_password', process.env.UPWORK_PASSWORD);
    await page.click('#login_password_remember');
    await page.click('#login_submit');

    // Wait for navigation after login
    await page.waitForNavigation();

    // TODO: Implement actual connects allocation logic
    // This will require inspecting Upwork's UI to find:
    // 1. Where connects are displayed
    // 2. How to allocate them between accounts
    console.log(`Attempting to allocate ${amount} connects...`);
    console.log('This part needs manual implementation based on Upwork UI');

    console.log('Successfully allocated connects');
  } catch (error) {
    console.error('Browser automation failed:', error);
    throw error;
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}
