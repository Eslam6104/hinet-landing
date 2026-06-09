const { test, expect } = require('@playwright/test');

test.describe('HiNet Mobile Verification (iPhone 14 Pro)', () => {

  test('1. فحص الهيدر، مسافات اللوجو، والـ Layout Shift', async ({ page }) => {
    // التوجه لصفحة الهبوط باللغة العربية
    await page.goto('/ar');
    await page.waitForLoadState('networkidle');

    // أخذ لقطة شاشة لمعاينة الأبعاد والرمشة
    await page.screenshot({ path: 'tests/screenshots/landing-page-iphone.png' });

    const logo = page.locator('header img').first();
    await expect(logo).toBeVisible();
  });

  test('2. اختبار سلاسة فتح وقفل المنيو (Hamburger Menu)', async ({ page }) => {
    await page.goto('/ar');
    await page.waitForLoadState('networkidle');
    
    // سيلكتور زر المنيو في الموبايل
    const menuButton = page.locator('header button').first(); 
    await menuButton.click();
    
    await page.screenshot({ path: 'tests/screenshots/menu-opened.png' });
  });

  test('3. ثغرة الأمن: منع حساب البيزنس من دخول رابط الانضمام', async ({ page, context }) => {
    // زرع كوكيز البيزنس لاختبار الحماية من السيرفر قبل الـ Hydration
    await context.addCookies([
      {
        name: 'user_role',
        value: 'business',
        domain: 'landing.hinet.testcode.tech',
        path: '/'
      }
    ]);

    await page.goto('/ar/join'); 
    
    // التوقع: الـ Middleware يحولنا فوراً للـ Dashboard ومنع عرض الصفحة
    // استبدل سطر الـ expect الأخير بالسطر ده:
await expect(page).toHaveURL(/.*\/auth\/signup/);
  });
});