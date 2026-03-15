import puppeteer from 'puppeteer';

(async () => {
    try {
        const browser = await puppeteer.launch();
        const page = await browser.newPage();
        
        // Use a wide desktop resolution
        await page.setViewport({ width: 1920, height: 1080 });
        
        await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });

        // Hero screenshot
        await page.screenshot({ path: 'hero_screenshot.jpg' });

        // Scroll to the end of phase 2
        await page.evaluate(() => {
            window.scrollBy(0, window.innerHeight * 1.5);
        });
        await new Promise(r => setTimeout(r, 1000));
        await page.screenshot({ path: 'engineering_screenshot.jpg' });
        
        // Scroll to the end
        await page.evaluate(() => {
            window.scrollBy(0, window.innerHeight * 3);
        });
        await new Promise(r => setTimeout(r, 1000));
        await page.screenshot({ path: 'reassembly_screenshot.jpg' });

        await browser.close();
        console.log("Screenshots captured successfully");
    } catch (e) {
        console.error("Screenshot capture failed:", e);
    }
})();
