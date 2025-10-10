import { Locator, Page } from "@playwright/test";





export default class SearchVoucherPage {

    private page: Page;
    readonly searchbar: Locator;
    readonly searchcombobox: Locator;
    readonly locationbox: Locator; //added recently
    readonly dayselection: Locator;
    readonly peopleselection: Locator;
    readonly findvoucher: Locator;

    constructor(page: Page) {
        this.page = page;
        this.searchbar = page.locator('#appSearchPlaceholderInput');
        this.searchcombobox = page.locator("//input[@role='combobox']");

        this.locationbox = page.getByLabel('Location');  //added recently 
        this.dayselection = page.getByLabel('Day');
        this.peopleselection = page.getByLabel('People');
        this.findvoucher = page.getByRole('button', { name: 'Find restaurants vouchers' }).first();
    }

    public async searchforrestaurants({location, date, numberOfPeople}:{location:string, date:string, numberOfPeople:string}) {
        await this.searchbar.waitFor({ state: 'visible' });
        await this.searchbar.click();
        await this.searchcombobox.waitFor({state:'visible'});
        await this.searchcombobox.fill('Restaurants');
        await this.searchcombobox.press('Enter');
        await this.locationbox.waitFor({ state: 'visible' });
        await this.locationbox.click();
        await this.locationbox.fill(location);
        await this.dayselection.click();
        await this.dayselection.selectOption(date);
        await this.peopleselection.click();
        await this.peopleselection.selectOption(numberOfPeople);
        await this.findvoucher.click();
    }








}