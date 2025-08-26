import {test, expect} from '@playwright/test'

test.beforeEach(async({page}) => {
    await page.goto('http://ashbyhq.com')
    await page.locator('[class="c-hugmbG c-hugmbG-cQvTiH-size-3 c-hugmbG-fsAjoA-appearance-primary c-hugmbG-guRKBj-size-4"]').click()
})

test('Fill out form', async({page}) => {
    const emailInput = page.getByRole('textbox', { name: "Email" })
    await emailInput.fill('test@example.com')         
    await expect(emailInput).toHaveValue('test@example.com')

    const firstNameInput = page.getByRole('textbox', { name: "First name" })
    await firstNameInput.fill('Ashby')
    await expect(firstNameInput).toHaveValue('Ashby')

    const lastNameInput = page.getByRole('textbox', { name: "Last name" })
    await lastNameInput.fill('Test')
    await expect(lastNameInput).toHaveValue('Test')

    const companySizeOptions = page.locator('#companySize option')
    await expect(companySizeOptions).toHaveText([
        "Select...",
        "1-50",
        "51-100",
        "101-1000",
        "1001-5000",
        "5001+"
    ])

    await page.selectOption('#companySize', { value: '101-1000' })
    await expect(page.locator('#companySize')).toHaveValue('101-1000')      // Verify the value was set

    const interestedInOptions = page.locator('#interestedInBound option')
    await expect(interestedInOptions).toHaveText([
        "Select...",
        "All-in-One Recruiting (ATS)",
        "Ashby Analytics",
        "Not sure yet"
    ])

    await page.selectOption('#interestedInBound', { value: 'All-in-One Recruiting (ATS)' })
    await expect(page.locator('#interestedInBound')).toHaveValue('All-in-One Recruiting (ATS)')

    const currentATSOptions = page.locator('#currentATS option')
    await expect(currentATSOptions).toHaveText([
        "Select...",
        "iCIMS",
        "Greenhouse",
        "Lever",
        "SmartRecruiters",
        "Workable",
        "Workday",
        "Other",
        "None"
    ])

    await page.selectOption('#currentATS', { value: 'Greenhouse' })
    await expect(page.locator('#currentATS')).toHaveValue('Greenhouse')

    const hearAboutUsTextbox = page.getByRole('textbox', { name: "How did you hear about us?" })  
    await hearAboutUsTextbox.fill('Known to be the best ATS')                                        
    await expect(hearAboutUsTextbox).toHaveValue('Known to be the best ATS')

    const scheduleDemoButton = page.getByRole('button', { name: "Schedule Demo" })
    await scheduleDemoButton.click()

    //await scheduleDemoButton.click()                     // example of how we could set an assertion for "Schedule Demo" click event
    //await expect(page).toHaveURL(/dashboard/)
})