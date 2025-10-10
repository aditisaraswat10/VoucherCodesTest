import { test, expect } from '@playwright/test';
import SearchVoucherPage from '../pages/searchVoucher';
import { getDateFromToday } from '../utilities/stringFunctions';

test.describe('SearchVoucherTest',async()=>{


  test('Search For Local Restaurants', async ({ page }) => {
  await page.goto('https://www.vouchercodes.co.uk/', {waitUntil: 'domcontentloaded', timeout: 15*1000});
  await page.getByRole('button', { name: 'Accept All' }).click();

  const searchvoucherpage = new SearchVoucherPage(page);
  const taregetdate = getDateFromToday(3);
  
  await searchvoucherpage.searchforrestaurants({location:'London', date:taregetdate, numberOfPeople:'2'});
  
  await page.getByRole('button', { name: 'Get Voucher' }).first().click();
  expect(await page.getByRole('button', { name: 'Email Voucher' }).isVisible()).toBe(true);
  
  
});


test('Search For Local Restaurants-Negative Scenario', async ({ page }) => {
  await page.goto('https://www.vouchercodes.co.uk/', {waitUntil: 'domcontentloaded', timeout: 15*1000});
  await page.getByRole('button', { name: 'Accept All' }).click();

  const searchvoucherpage = new SearchVoucherPage(page);
  const taregetdate = getDateFromToday(2);
  
  await searchvoucherpage.searchforrestaurants({location:'London', date:taregetdate, numberOfPeople:'3'});
  
  await page.getByRole('button', { name: 'Get Voucher' }).first().click();
  expect(await page.getByRole('button', { name: 'Email Voucher' }).isVisible()).toBe(false);

  
});
})