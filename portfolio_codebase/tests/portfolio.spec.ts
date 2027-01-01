import { expect, test } from '@playwright/test';

test.describe('Portfolio E2E', () => {
	test('renders hero, enhanced images, and all sections', async ({ page }) => {
		await page.goto('/');

		await expect(page).toHaveTitle(/Jhustiene Casey Dela Cruz/);
		await expect(page.getByRole('heading', { level: 1 })).toContainText('Jhustiene Casey Dela Cruz');
		await expect(page.getByText('Currently Building: Market Surveillance & AML Analyst')).toBeVisible();

		// Enhanced images render inside <picture> tags and finish loading
		const pictures = page.locator('#gallery picture img');
		await expect(pictures).toHaveCount(10);
		for (let i = 0; i < 10; i++) {
			await expect(pictures.nth(i)).toHaveJSProperty('complete', true);
		}

		// Credentials Vault shows all 24 items by default
		await expect(page.locator('#credentials a')).toHaveCount(24);
	});

	test('switches pillar tabs via click and keyboard arrow keys', async ({ page }) => {
		await page.goto('/');

		const amlTab = page.getByRole('tab', { name: 'AML & Surveillance' });
		const traderTab = page.getByRole('tab', { name: 'Trader & Analyst' });
		const accountantTab = page.getByRole('tab', { name: 'Accountant' });

		await expect(amlTab).toHaveAttribute('aria-selected', 'true');
		await expect(page.getByRole('heading', { name: 'Market Surveillance & AML Analyst' })).toBeVisible();

		await traderTab.click();
		await expect(traderTab).toHaveAttribute('aria-selected', 'true');
		await expect(
			page.getByRole('tabpanel', { name: 'Trader & Analyst' }).getByRole('heading', { name: 'Trader & Market Analyst' })
		).toBeVisible();

		// Keyboard navigation across Bits UI tabs
		await traderTab.press('ArrowRight');
		await expect(accountantTab).toHaveAttribute('aria-selected', 'true');
		await expect(
			page.getByRole('tabpanel', { name: 'Accountant' }).getByRole('heading', { name: 'Accountant' })
		).toBeVisible();
	});

	test('filters gallery and credentials sections', async ({ page }) => {
		await page.goto('/');

		await page.getByRole('button', { name: 'AML & Surveillance (1)' }).click();
		await expect(page.locator('#gallery picture')).toHaveCount(1);

		await page.getByRole('button', { name: 'Trader & Analyst (7)' }).click();
		await expect(page.locator('#gallery picture')).toHaveCount(7);

		await page.getByRole('button', { name: 'Accountant (2)' }).click();
		await expect(page.locator('#gallery picture')).toHaveCount(2);

		await page.getByRole('button', { name: 'All (10)' }).click();
		await expect(page.locator('#gallery picture')).toHaveCount(10);

		const credsSection = page.locator('#credentials');
		await credsSection.getByRole('button', { name: 'AML & Compliance', exact: true }).click();
		await expect(credsSection.locator('a')).toHaveCount(9);

		await credsSection.getByRole('button', { name: 'Accounting & Tax', exact: true }).click();
		await expect(credsSection.locator('a')).toHaveCount(9);

		await credsSection.getByRole('button', { name: 'In Progress', exact: true }).click();
		await expect(credsSection.locator('a')).toHaveCount(6);
	});

	test('opens lightbox dialog, navigates images, and closes with Escape', async ({ page }) => {
		await page.goto('/');

		await page.locator('#gallery button', { hasText: 'Producers Savings Bank' }).click();
		const dialog = page.getByRole('dialog');
		await expect(dialog).toBeVisible();
		await expect(dialog).toContainText('1 / 10');

		await dialog.getByRole('button', { name: 'Next image' }).click();
		await expect(dialog).toContainText('2 / 10');

		await page.keyboard.press('ArrowLeft');
		await expect(dialog).toContainText('1 / 10');

		await page.keyboard.press('Escape');
		await expect(dialog).toBeHidden();
	});

	test('copies contact email with visual confirmation', async ({ page, context }) => {
		await context.grantPermissions(['clipboard-read', 'clipboard-write']);
		await page.goto('/');

		const emailBtn = page.getByRole('button', { name: 'delacruzjhustienecasey@gmail.com' });
		await emailBtn.click();
		await expect(page.locator('#contact').getByText('Copied!')).toBeVisible();
	});

	test('answers resume questions with retrieved sources and declines unsupported topics', async ({ page }) => {
		await page.route('**/api/resume-chat', async (route) => {
			const question = (route.request().postDataJSON() as { question: string }).question;
			await route.fulfill({
				json: question.includes('favorite movie')
					? {
							answer:
								'I couldn’t find supporting information for that in the resume. Try asking about experience, education, skills, or credentials.',
							sources: []
						}
					: {
							answer:
								'At Producers Savings Bank, Jhustiene supported account openings and KYC checks, and automated loan term-date calculations for about 2,000 records.',
							sources: [
								{
									title: 'Internship — KYC, Risk & AMLA Compliance',
									source: 'Resume · Market Surveillance & AML Analyst · Producers Savings Bank Corporation (Cainta, Rizal)'
								}
							]
						}
			});
		});
		await page.goto('/');
		await page.getByRole('button', { name: 'Ask about my resume' }).click();

		const chat = page.getByRole('dialog', { name: 'Resume assistant' });
		await expect(chat).toBeVisible();
		await chat.getByRole('button', { name: 'What did Jhustiene do at the bank?' }).click();
		await expect(chat).toContainText('automated loan term-date calculations');
		await expect(chat).toContainText('Resume · Market Surveillance & AML Analyst');

		await chat.getByRole('textbox', { name: 'Ask about the resume' }).fill('What is his favorite movie?');
		await chat.getByRole('button', { name: 'Send message' }).click();
		await expect(chat).toContainText('I couldn’t find supporting information for that in the resume.');
	});
});
