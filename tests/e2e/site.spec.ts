import { expect, test } from '@playwright/test';

test('homepage presents the full library family', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle('ArchUnit');
  await expect(
    page.getByRole('heading', { name: /architecture is a behavior/i, level: 1 }),
  ).toBeVisible();
  await expect(
    page.getByRole('heading', { name: /architecture tests in the language/i }),
  ).toBeVisible();
  await expect(page.locator('.project-card')).toHaveCount(9);
  await expect(page.locator('.project-card .status-pill')).toHaveText(
    Array.from({ length: 9 }, () => /^Stable \d+\.\d+\.\d+$/),
  );
  await expect(page.getByRole('tab')).toHaveCount(9);
  await expect(page.locator('.site-header .brand-wordmark')).toHaveText('ArchUnit');
  await expect(page.locator('.site-header .brand-wordmark span')).toHaveCount(0);
  await expect(page.locator('.header-github')).toHaveAttribute('aria-label', 'GitHub');
  await expect(page.locator('.header-github')).toHaveAttribute(
    'href',
    'https://github.com/search?q=ArchUnit+user%3ALukasNiessen+org%3Adragonsec-ai&type=repositories',
  );
  const libraryWord = page.locator('[data-library-word]');
  const initialLibraryWord = (await libraryWord.textContent()) ?? '';
  expect(['TS', 'Python', '.NET', 'Ruby', 'Rust', 'Zig', 'Go', 'Java', 'PHP']).toContain(
    initialLibraryWord,
  );
  await expect(libraryWord).not.toHaveText(initialLibraryWord, { timeout: 5_500 });
  await page.waitForTimeout(500);
  const wordAndUnderlineWidths = await page.evaluate(() => {
    const word = document.querySelector<HTMLElement>('[data-library-word]');
    const underline = document.querySelector<HTMLElement>('.hero-word-underline');
    return {
      word: word?.getBoundingClientRect().width ?? 0,
      underline: Number.parseFloat(underline ? getComputedStyle(underline).width : '0'),
    };
  });
  expect(Math.abs(wordAndUnderlineWidths.word - wordAndUnderlineWidths.underline)).toBeLessThan(2);

  if ((page.viewportSize()?.width ?? 0) > 760) {
    const brand = await page.locator('.site-header .brand').boundingBox();
    const firstNavigationLink = await page.locator('.nav-dropdown__trigger').first().boundingBox();
    const themeControl = await page.locator('[data-theme-toggle]').boundingBox();
    expect(firstNavigationLink?.x ?? 0).toBeGreaterThan((brand?.x ?? 0) + (brand?.width ?? 0));
    expect(firstNavigationLink?.x ?? Infinity).toBeLessThan(
      (page.viewportSize()?.width ?? 0) * 0.55,
    );
    expect(themeControl?.x ?? 0).toBeGreaterThan((page.viewportSize()?.width ?? 0) * 0.7);

    if ((page.viewportSize()?.width ?? 0) > 1050) {
      const lede = await page.locator('.hero-lede').boundingBox();
      const dividerX = (page.viewportSize()?.width ?? 0) / 2;
      expect((lede?.x ?? 0) + (lede?.width ?? Infinity)).toBeLessThanOrEqual(dividerX - 12);
    }
  }

  const phpTab = page.getByRole('tab', { name: 'PHP' });
  await phpTab.click();
  await expect(phpTab).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('tabpanel', { name: 'PHP' })).toBeVisible();
  await expect(page.locator('body')).not.toContainText(String.fromCodePoint(0x2014));

  const isMobile = (page.viewportSize()?.width ?? 1000) <= 760;
  if (isMobile) {
    await page.getByRole('button', { name: 'Toggle navigation' }).click();
  }
  const startButton = isMobile
    ? page.locator('.mobile-nav-actions .button--lime')
    : page.locator('.header-started');
  await startButton.hover();
  const hoverColors = await startButton.evaluate((element) => {
    const style = getComputedStyle(element);
    return { background: style.backgroundColor, foreground: style.color };
  });
  expect(hoverColors.background).not.toBe(hoverColors.foreground);
});

test('the homepage word cycle respects reduced-motion preferences', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('[data-library-word]')).toHaveText('TS');
  await page.waitForTimeout(2_900);
  await expect(page.locator('[data-library-word]')).toHaveText('TS');
});

test('every implementation has an indexable detail page', async ({ page }) => {
  test.setTimeout(60_000);
  const slugs = ['typescript', 'python', 'dotnet', 'ruby', 'rust', 'zig', 'go', 'java', 'php'];

  for (const slug of slugs) {
    const response = await page.goto(`/${slug}/`);
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      `https://www.archunit.net/${slug}/`,
    );
    await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1);
    await expect(page.locator('.documentation-topic')).toHaveCount(3);
    await expect(page.locator('.adoption-panel')).toHaveCount(1);
    await expect(page.locator('.detail-meta')).toContainText(/Stable \d+\.\d+\.\d+/);
    const logo = page.locator('.detail-title-row .project-mark img');
    await expect
      .poll(() => logo.evaluate((img: HTMLImageElement) => img.naturalWidth))
      .toBeGreaterThan(0);
    if (slug === 'java') {
      await expect(page.getByRole('link', { name: /Documentation/i }).first()).toHaveAttribute(
        'href',
        'https://dragonsec-ai.github.io/ArchUnitJava/',
      );
      await expect(page.getByRole('link', { name: /Maven Central/i }).first()).toHaveAttribute(
        'href',
        'https://central.sonatype.com/artifact/io.github.tristankruse/archunitjava/1.0.0',
      );
    }
    if (slug === 'ruby') {
      await expect(page.locator('.deep-dive-section')).toContainText(
        'ArchUnit.assert_passes(rule)',
      );
    }
    const mark = await page.locator('.detail-title-row .project-mark').boundingBox();
    expect(mark).not.toBeNull();
    expect(Math.abs((mark?.width ?? 0) - (mark?.height ?? 0))).toBeLessThanOrEqual(1);
  }
});

test('ArchUnitGo uses its official mark, a muted demo, and readable installation text', async ({
  page,
}) => {
  await page.goto('/go/');

  await expect(page.locator('.detail-title-row .project-mark img')).toHaveAttribute(
    'src',
    '/logos/archunitgo.jpg',
  );

  const demo = page.getByTitle('ArchUnitGo architecture test demo');
  await expect(demo).toHaveCount(1);
  const demoSource = (await demo.getAttribute('src')) ?? '';
  expect(demoSource).toContain('https://www.youtube-nocookie.com/embed/dFtiuRMr_MQ?');
  for (const parameter of [
    'autoplay=1',
    'mute=1',
    'loop=1',
    'playlist=dFtiuRMr_MQ',
    'playsinline=1',
    'controls=1',
    'enablejsapi=1',
    'origin=https%3A%2F%2Fwww.archunit.net',
  ]) {
    expect(demoSource).toContain(parameter);
  }
  await expect(page.getByRole('link', { name: 'Watch on YouTube' })).toHaveAttribute(
    'href',
    'https://www.youtube.com/watch?v=dFtiuRMr_MQ',
  );

  const frame = await page.locator('.project-demo-frame').boundingBox();
  expect(frame).not.toBeNull();
  expect((frame?.width ?? 0) / (frame?.height ?? 1)).toBeCloseTo(16 / 9, 1);

  await page.evaluate(() => {
    globalThis.localStorage.setItem('archunit-theme', 'light');
    document.documentElement.dataset.theme = 'light';
  });
  const installContrast = await page.locator('.install-command').evaluate((element) => {
    const channel = (value: number) => {
      const normalized = value / 255;
      return normalized <= 0.04045 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4;
    };
    const luminance = (value: string) => {
      const [red = 0, green = 0, blue = 0] = value.match(/[\d.]+/g)?.map(Number) ?? [];
      return 0.2126 * channel(red) + 0.7152 * channel(green) + 0.0722 * channel(blue);
    };
    const foreground = luminance(getComputedStyle(element.querySelector('code')!).color);
    const background = luminance(getComputedStyle(element).backgroundColor);
    return (Math.max(foreground, background) + 0.05) / (Math.min(foreground, background) + 0.05);
  });
  expect(installContrast).toBeGreaterThanOrEqual(4.5);

  await page.goto('/');
  await expect(page.locator('.project-card[href="/go/"] .project-mark img')).toHaveAttribute(
    'src',
    '/logos/archunitgo.jpg',
  );
  await page.goto('/stats/');
  await expect(page.locator('.stars-row[href="/go/"] .project-mark img')).toHaveAttribute(
    'src',
    '/logos/archunitgo.jpg',
  );
});

test('all libraries use their official logos in the catalogue and statistics', async ({ page }) => {
  const logos = {
    typescript: 'archunitts.png',
    python: 'archunitpython.png',
    dotnet: 'archunitnet.png',
    ruby: 'archunitruby.png',
    rust: 'archunitrust.png',
    zig: 'archunitzig.png',
    go: 'archunitgo.jpg',
    java: 'archunitjava.png',
    php: 'archunitphp.png',
  };
  for (const [path, selector] of [
    ['/', '.project-card'],
    ['/stats/', '.stars-row'],
  ] as const) {
    await page.goto(path);
    for (const [slug, file] of Object.entries(logos)) {
      await expect(page.locator(`${selector}[href="/${slug}/"] .project-mark img`)).toHaveAttribute(
        'src',
        '/logos/' + file,
      );
    }
  }
});

test('ArchUnitTS presents its silent product demo on the library page', async ({ page }) => {
  await page.goto('/typescript/');

  const demo = page.getByTitle('ArchUnitTS architecture test demo');
  await expect(demo).toHaveCount(1);
  const demoSource = (await demo.getAttribute('src')) ?? '';
  expect(demoSource).toContain('https://www.youtube-nocookie.com/embed/P9ax9rfPrCM?');
  expect(demoSource).toContain('mute=1');
  expect(demoSource).toContain('loop=1');
  expect(demoSource).toContain('playlist=P9ax9rfPrCM');
  await expect(page.getByRole('link', { name: 'Watch on YouTube' })).toHaveAttribute(
    'href',
    'https://www.youtube.com/watch?v=P9ax9rfPrCM',
  );
});

test('ArchUnitRust presents its silent product demo on the library page', async ({ page }) => {
  await page.goto('/rust/');

  const demo = page.getByTitle('ArchUnitRust architecture test demo');
  await expect(demo).toHaveCount(1);
  const demoSource = (await demo.getAttribute('src')) ?? '';
  expect(demoSource).toContain('https://www.youtube-nocookie.com/embed/LOTMheu2exo?');
  expect(demoSource).toContain('mute=1');
  expect(demoSource).toContain('loop=1');
  expect(demoSource).toContain('playlist=LOTMheu2exo');
  await expect(page.getByRole('link', { name: 'Watch on YouTube' })).toHaveAttribute(
    'href',
    'https://www.youtube.com/watch?v=LOTMheu2exo',
  );
});

test('ArchUnitPython presents its silent product demo on the library page', async ({ page }) => {
  await page.goto('/python/');

  const demo = page.getByTitle('ArchUnitPython architecture test demo');
  await expect(demo).toHaveCount(1);
  const demoSource = (await demo.getAttribute('src')) ?? '';
  expect(demoSource).toContain('https://www.youtube-nocookie.com/embed/WPnNqbkCWuk?');
  expect(demoSource).toContain('mute=1');
  expect(demoSource).toContain('loop=1');
  expect(demoSource).toContain('playlist=WPnNqbkCWuk');
  await expect(page.getByRole('link', { name: 'Watch on YouTube' })).toHaveAttribute(
    'href',
    'https://www.youtube.com/watch?v=WPnNqbkCWuk',
  );
});

test('library cards keep the active theme when hovered', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => globalThis.localStorage.setItem('archunit-theme', 'light'));
  await page.reload();
  const card = page.locator('.project-card').first();
  const before = await card.evaluate((element) => getComputedStyle(element).backgroundColor);
  await card.hover();
  const after = await card.evaluate((element) => getComputedStyle(element).backgroundColor);
  expect(before).not.toBe('rgb(17, 21, 27)');
  expect(after).not.toBe('rgb(17, 21, 27)');
});

test('navigation and contributor content remain usable on mobile', async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.includes('mobile'), 'Mobile-only navigation check');
  await page.goto('/team/');

  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
  const skipLinkState = await page.locator('.skip-link').evaluate((element) => {
    const style = getComputedStyle(element);
    return { opacity: style.opacity, pointerEvents: style.pointerEvents };
  });
  expect(skipLinkState).toEqual({ opacity: '0', pointerEvents: 'none' });

  await expect(page.getByRole('heading', { name: /five people/i })).toBeVisible();
  await expect(page.locator('.team-card')).toHaveCount(5);
  await expect(page.locator('.team-card__profile')).toHaveCount(5);
  const teamPortrait = await page.locator('.team-card__profile > img').first().boundingBox();
  expect(Math.abs((teamPortrait?.width ?? 0) - (teamPortrait?.height ?? 0))).toBeLessThanOrEqual(1);
  expect(teamPortrait?.width ?? Infinity).toBeLessThanOrEqual(120);
  await expect(page.getByRole('link', { name: /explore jobs/i })).toBeVisible();
});

test('company navigation exposes about, people, jobs, and conversion actions', async ({ page }) => {
  test.setTimeout(60_000);
  await page.goto('/');
  if ((page.viewportSize()?.width ?? 1000) <= 760) {
    await page.getByRole('button', { name: 'Toggle navigation' }).click();
  }
  await page.getByRole('button', { name: 'Company' }).click();
  await expect(page.getByRole('link', { name: /^About/ }).first()).toBeVisible();
  await expect(page.getByRole('link', { name: /^Who uses ArchUnit/ }).first()).toBeVisible();
  await expect(page.getByRole('link', { name: /^Mission/ }).first()).toBeVisible();
  await expect(page.getByRole('link', { name: /^Principles/ }).first()).toBeVisible();
  await expect(page.getByRole('link', { name: /^People/ }).first()).toBeVisible();
  await expect(page.getByRole('link', { name: /^Jobs/ }).first()).toBeVisible();

  const aboutResponse = await page.goto('/about/');
  expect(aboutResponse?.status()).toBe(200);
  await expect(page.getByRole('heading', { name: /architecture decisions/i })).toBeVisible();

  const jobsResponse = await page.goto('/jobs/');
  expect(jobsResponse?.status()).toBe(200);
  await expect(page.locator('.job-opening')).toHaveCount(5);
  await expect(page.getByRole('link', { name: /apply by email/i }).first()).toHaveAttribute(
    'href',
    /^mailto:hello@dragonsec\.ai/,
  );
});

test('who uses ArchUnit names public adopters in text, each with its repository', async ({
  page,
}) => {
  const response = await page.goto('/who-uses-archunit/');
  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { name: /who uses archunit/i, level: 1 })).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://www.archunit.net/who-uses-archunit/',
  );

  await expect(page.getByRole('heading', { name: /from one repository to 151/i })).toBeVisible();
  await expect(page.locator('.growth-chart__line')).toHaveCount(1);
  await expect(page.locator('.growth-chart__end')).toHaveText('151');
  await expect(page.locator('.growth-data tbody tr')).toHaveCount(15);
  const libraries = page.locator('.growth-libraries li');
  await expect(libraries).toHaveCount(5);
  await expect(libraries.first()).toContainText('117');
  await expect(page.locator('.growth-libraries')).not.toContainText('ArchUnitZig');
  const plot = page.locator('.growth-chart__plot');
  await plot.focus();
  await expect(page.locator('.growth-chart__tooltip strong')).toHaveText('151');
  await page.keyboard.press('Home');
  await expect(page.locator('.growth-chart__tooltip strong')).toHaveText('1');

  const entries = page.locator('.adopter');
  await expect(entries).toHaveCount(20);
  await expect(entries.first().getByRole('heading', { level: 3 })).toHaveText('Neo4j Labs');
  await expect(page.locator('.adopter a[href^="https://github.com/"]')).toHaveCount(20);
  await expect(page.locator('.adopters-section img')).toHaveCount(0);

  await expect(page.getByText('…and many more.')).toBeVisible();
  await expect(
    page.getByText(
      'This list only covers public repositories. ArchUnit also has strong enterprise adoption in private codebases.',
    ),
  ).toBeVisible();
  await expect(page.locator('.adopters-note')).toContainText('Compiled in December 2026.');
  await expect(page.locator('.adopters-note')).toContainText('does not imply endorsement');
  await expect(page.locator('body')).not.toContainText(String.fromCodePoint(0x2014));

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

test('enterprise navigation and sales resources are complete', async ({ page }) => {
  test.setTimeout(60_000);
  await page.goto('/');
  if ((page.viewportSize()?.width ?? 1000) <= 760) {
    await page.getByRole('button', { name: 'Toggle navigation' }).click();
  }
  await page.getByRole('button', { name: 'Products' }).click();
  await expect(page.getByRole('link', { name: /^Enterprise/ }).first()).toBeVisible();
  await expect(page.getByRole('link', { name: /^Use cases/ }).first()).toBeVisible();
  await expect(page.getByRole('link', { name: /^Integrations/ }).first()).toBeVisible();

  for (const route of [
    '/enterprise/',
    '/use-cases/',
    '/integrations/',
    '/resources/',
    '/mission/',
    '/principles/',
    '/support/',
    '/status/',
  ]) {
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      `https://www.archunit.net${route}`,
    );
  }
  await page.goto('/resources/');
  await expect(page.locator('.resource-library-grid article')).toHaveCount(6);
});

test('every team member has a complete, indexable profile', async ({ page }) => {
  const slugs = [
    'lukas-niessen',
    'tristan-kruse',
    'jan-heimann',
    'deban-kumar-sahu',
    'robey-beswick',
  ];

  for (const slug of slugs) {
    const response = await page.goto(`/team/${slug}/`);
    expect(response?.status()).toBe(200);
    await expect(page.locator('.profile-hero h1')).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      `https://www.archunit.net/team/${slug}/`,
    );
    await expect(page.locator('.profile-focus-grid article')).toHaveCount(3);
    await expect(page.locator('.profile-work-section li')).toHaveCount(3);
    if (slug === 'lukas-niessen') {
      await expect(page.locator('.profile-publication-card')).toHaveCount(5);
    } else if (slug === 'tristan-kruse') {
      await expect(page.locator('.profile-publication-card')).toHaveCount(1);
      await expect(page.locator('.profile-publication-card')).toHaveAttribute(
        'href',
        'https://medium.com/@krusetristan1/your-python-architecture-should-be-tested-not-just-documented-23b2e7a18c00',
      );
    } else {
      await expect(page.locator('.profile-publications-section')).toHaveCount(0);
    }
    const relatedPortrait = await page.locator('.profile-team-grid img').first().boundingBox();
    expect(
      Math.abs((relatedPortrait?.width ?? 0) - (relatedPortrait?.height ?? 0)),
    ).toBeLessThanOrEqual(1);
    await expect(page.getByRole('link', { name: /email/i }).first()).toHaveAttribute(
      'href',
      slug === 'tristan-kruse'
        ? /^mailto:krusetristan1@gmail\.com/
        : slug === 'lukas-niessen'
          ? /^mailto:lukas@dragonsec\.ai/
          : slug === 'jan-heimann'
            ? /^mailto:jan@dragonsec\.ai/
            : /^mailto:hello@dragonsec\.ai/,
    );
    const structuredData = await page.locator('script[type="application/ld+json"]').textContent();
    expect(structuredData).toContain('ProfilePage');
    expect(structuredData).toContain('Person');
  }
});

test('theme choice persists across navigation and reloads', async ({ page }) => {
  await page.goto('/');
  const initialTheme = await page.locator('html').getAttribute('data-theme');
  const nextTheme = initialTheme === 'light' ? 'dark' : 'light';
  if ((page.viewportSize()?.width ?? 1000) <= 760) {
    await page.getByRole('button', { name: 'Toggle navigation' }).click();
  }
  await page.locator('[data-theme-toggle]').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', nextTheme);
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', nextTheme);
  await expect(page.locator('[data-theme-toggle]')).toHaveAttribute(
    'aria-label',
    nextTheme === 'light' ? 'Use dark mode' : 'Use light mode',
  );
});

test('blog index and adapted articles are statically accessible', async ({ page }) => {
  await page.goto('/blog/');
  await expect(page.locator('.blog-card')).toHaveCount(6);
  await expect(page.locator('.blog-card').first()).toContainText('12 September 2026');
  await expect(
    page.getByRole('link', {
      name: /Your Python Architecture Should Be Tested, Not Just Documented/i,
    }),
  ).toHaveAttribute(
    'href',
    'https://medium.com/@krusetristan1/your-python-architecture-should-be-tested-not-just-documented-23b2e7a18c00',
  );
  const response = await page.goto('/blog/archunitts-vs-tsarch/');
  expect(response?.status()).toBe(200);
  await expect(
    page.getByRole('heading', {
      name: 'ArchUnitTS vs. tsarch in 2026: which architecture test should you choose?',
      level: 1,
    }),
  ).toBeVisible();
  await expect(page.locator('.article-body section')).toHaveCount(9);
  if ((page.viewportSize()?.width ?? 1000) > 1050) {
    const aside = await page.locator('.article-aside').boundingBox();
    const body = await page.locator('.article-body').boundingBox();
    expect(aside?.width ?? Infinity).toBeLessThanOrEqual(230);
    expect(body?.width ?? 0).toBeGreaterThan(aside?.width ?? Infinity);
  }
});

test('the how-it-works walkthrough explains the graph model, all nine languages, and interactive visuals', async ({
  page,
}) => {
  await page.goto('/how-archunit-works/');
  await expect(
    page.getByRole('heading', { name: /source code becomes a directed graph/i, level: 1 }),
  ).toBeVisible();
  await expect(page.locator('.hw-chapters a')).toHaveCount(8);

  const globalTabs = page.locator('[data-global-lang-tab]');
  await expect(globalTabs).toHaveText([
    'TypeScript',
    'Python',
    'Rust',
    'Ruby',
    'Go',
    'Zig',
    '.NET',
    'Java',
    'PHP',
  ]);
  await expect(page.locator('#global-lang-tab-typescript')).toHaveAttribute(
    'aria-selected',
    'true',
  );

  // Verify zero em-dashes and zero unformatted code elements
  await expect(page.locator('body')).not.toContainText(String.fromCodePoint(0x2014));
  const unformattedCodeCount = await page
    .locator('#main-content code')
    .evaluateAll(
      (elements) =>
        elements.filter(
          (element) =>
            !element.classList.contains('inline-code') && element.closest('.code-window') === null,
        ).length,
    );
  expect(unformattedCodeCount).toBe(0);

  // Interactive Directed Graph Explorer (Chapter 01)
  const explorer = page.locator('[data-graph-explorer]');
  await expect(explorer).toHaveAttribute('data-mode', 'anatomy');
  await page.getByRole('button', { name: 'Rule: UI must not reach DB' }).click();
  await expect(explorer).toHaveAttribute('data-mode', 'boundary');
  await expect(explorer.getByText('1 boundary violation')).toBeVisible();
  await page.getByRole('button', { name: 'Rule: Domain stays cycle-free' }).click();
  await expect(explorer).toHaveAttribute('data-mode', 'cycle');
  await expect(explorer.getByText('1 cycle detected')).toBeVisible();

  // Keyboard navigation and synchronized language switching across all chapters
  const tsTab = page.locator('#global-lang-tab-typescript');
  await tsTab.focus();
  await tsTab.press('ArrowRight');
  await expect(page.locator('#global-lang-tab-python')).toBeFocused();
  await expect(page.locator('#global-lang-tab-python')).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#ingest-code-tab-python')).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#cycle-algo-tab-python')).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByText(/Mutate dirnames/i)).toBeVisible();

  await page.locator('#global-lang-tab-python').press('End');
  await expect(page.locator('#global-lang-tab-php')).toBeFocused();
  await expect(page.locator('#global-lang-tab-php')).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#ingest-code-panel-php')).toBeVisible();
  await expect(page.locator('#ingest-code-panel-php')).toContainText('NodeTraverser');

  await page.locator('#global-lang-tab-php').press('Home');
  await expect(tsTab).toBeFocused();
  await expect(page.locator('[data-global-lang-bar] [role="tab"][tabindex="0"]')).toHaveCount(1);

  for (const [slug, code] of [
    ['zig', 'std.zig.Ast.parse'],
    ['dotnet', 'CSharpCompilation.Create'],
    ['java', 'classFile.parse'],
  ] as const) {
    await page.locator('#global-lang-tab-' + slug).click();
    await expect(page.locator('#ingest-code-panel-' + slug)).toBeVisible();
    await expect(page.locator('#ingest-code-panel-' + slug)).toContainText(code);
  }

  await page.locator('#global-lang-tab-rust').click();
  await expect(page.locator('#ingest-code-panel-rust')).toContainText('MetadataCommand');
  await expect(page.locator('#cycle-algo-panel-rust')).toContainText('shortest_cycles');

  await page.locator('#global-lang-tab-ruby').click();
  await expect(page.locator('#ingest-code-panel-ruby')).toContainText('Prism.parse');
  await expect(page.locator('#boundary-adapter-panel-ruby')).toContainText('RSpecPassMatcher');

  await page.locator('#global-lang-tab-go').click();
  await expect(page.locator('#ingest-code-panel-go')).toContainText('parser.ImportsOnly');
  await expect(page.locator('#cycle-algo-panel-go')).toContainText('tarjanSearch');

  // Language selection persists across reloads
  await page.reload();
  await expect(page.locator('#global-lang-tab-go')).toHaveAttribute('aria-selected', 'true');
  await page.locator('#global-lang-tab-typescript').click();

  // Captured Trace Lab (Chapter 04)
  await expect(page.locator('[data-evidence-terminal] [data-log-line]')).toHaveCount(17);
  await expect(page.locator('[data-log-line]').first()).toBeVisible();
  await page.getByRole('button', { name: 'Replay trace' }).click();
  await expect(page.getByRole('button', { name: 'Replaying...' })).toBeDisabled();
  await expect(page.locator('[data-log-line]').first()).toHaveAttribute('data-complete', '');
  await page.getByRole('button', { name: 'Show complete trace' }).click();
  await expect(page.getByRole('button', { name: 'Replay trace' })).toBeEnabled();
  await expect(page.locator('[data-log-line][data-active]')).toHaveCount(0);
  await expect(page.locator('[data-log-line][data-complete]')).toHaveCount(17);
  await expect(page.locator('[data-evidence-terminal] pre')).toHaveAttribute('aria-busy', 'false');

  // Interactive Tarjan + Johnson Visualizer (Chapter 06)
  const sim = page.locator('[data-tarjan-sim]');
  await expect(sim).toHaveAttribute('data-step', '1');
  await sim.locator('[data-tarjan-next]').click();
  await expect(sim).toHaveAttribute('data-step', '2');
  await sim.locator('[data-tarjan-jump="4"]').click();
  await expect(sim).toHaveAttribute('data-step', '4');
  await expect(sim.locator('[data-tj-node="logger"]')).toHaveAttribute('data-state', 'pruned');
  await sim.locator('[data-tarjan-jump="6"]').click();
  await expect(sim).toHaveAttribute('data-step', '6');
  await expect(sim.locator('[data-tj-edge="token-auth"]')).toHaveAttribute('data-state', 'cycle');

  // Sticky chapter navigation highlights current section
  await page.locator('#cycle-detection').evaluate((section) => {
    globalThis.scrollTo({ top: section.getBoundingClientRect().top + globalThis.scrollY - 140 });
  });
  await expect(page.locator('[data-chapter-link="cycle-detection"]')).toHaveAttribute(
    'data-current',
    '',
  );
  await expect(page.locator('[data-chapter-link="cycle-detection"]')).toHaveAttribute(
    'aria-current',
    'location',
  );
  await expect(page.locator('[data-chapter-link][aria-current="location"]')).toHaveCount(1);

  // Deep dives section links to three dedicated pages
  await expect(page.locator('.hw-deep-dive-card')).toHaveCount(3);

  // Zero horizontal overflow down to 320px and 375px
  for (const width of [320, 375]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/how-archunit-works/?language=php');
    await expect(page.locator('#global-lang-tab-php')).toHaveAttribute('aria-selected', 'true');
    const clipped = await page
      .locator('[data-lang-tab][aria-selected="true"]')
      .evaluateAll((tabs) =>
        tabs
          .filter((tab) => {
            const bounds = tab.getBoundingClientRect();
            return bounds.left < 0 || bounds.right > document.documentElement.clientWidth;
          })
          .map((tab) => tab.id),
      );
    expect(clipped).toEqual([]);
    const viewportWidth = await page.evaluate(() => ({
      client: document.documentElement.clientWidth,
      scroll: document.documentElement.scrollWidth,
    }));
    expect(viewportWidth.scroll).toBeLessThanOrEqual(viewportWidth.client + 1);
  }
});

test('every how-it-works deep-dive page renders with valid metadata and zero overflow', async ({
  page,
}) => {
  const slugs = [
    'caching-and-performance',
    'cycle-detection-internals',
    'cross-language-extraction',
  ];
  for (const slug of slugs) {
    const response = await page.goto(`/how-archunit-works/${slug}/`);
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      `https://www.archunit.net/how-archunit-works/${slug}/`,
    );
    await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1);
    await expect(page.locator('body')).not.toContainText(String.fromCodePoint(0x2014));
    await expect(page.locator('.dd-more__card')).toHaveCount(2);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1,
    );
    expect(overflow).toBe(true);
  }
});

test('the walkthrough keeps its evidence readable without JavaScript', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    ...(baseURL ? { baseURL } : {}),
  });
  const page = await context.newPage();
  await page.goto('/how-archunit-works/');
  await expect(page.locator('[data-evidence-terminal] [data-log-line]')).toHaveCount(17);
  await expect(page.locator('[data-evidence-terminal] [data-log-line]').first()).toBeVisible();
  await expect(page.locator('[data-global-lang-bar]')).toBeHidden();
  await expect(page.locator('#ingest-code-panel-typescript')).toBeVisible();
  await expect(page.locator('.tarjan-sim__fallback-steps li')).toHaveCount(6);
  await expect(page.getByRole('button', { name: 'Replay trace' })).toBeHidden();
  await expect(page.getByRole('button', { name: 'Show complete trace' })).toBeHidden();
  await context.close();
});

test('the walkthrough animations respect reduced-motion preferences', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/how-archunit-works/');
  await page.getByRole('button', { name: 'Replay trace' }).click();
  await expect(page.locator('[data-log-line][data-complete]')).toHaveCount(17);
  await expect(page.locator('[data-log-line][data-active]')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Replay trace' })).toBeEnabled();
  await expect(page.locator('[data-evidence-terminal] pre')).toHaveAttribute('aria-busy', 'false');

  await page.locator('[data-tarjan-play]').click();
  await expect(page.locator('[data-tarjan-sim]')).toHaveAttribute('data-step', '6');
});

test('why we exist tells the story with evidence, agent-native tests and the mission', async ({
  page,
}) => {
  const response = await page.goto('/why-we-exist/');
  expect(response?.status()).toBe(200);
  await expect(page.locator('h1')).toHaveText('The world runs on software.');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://www.archunit.net/why-we-exist/',
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    'https://www.archunit.net/images/og-why-we-exist.png',
  );
  await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1);
  await expect(page.locator('body')).toHaveClass(/chrome-dark/);
  await expect(page.locator('body')).not.toContainText(String.fromCodePoint(0x2014));

  await expect(page.locator('.why-hundred__caption')).toContainText(
    '100% of code is written by AI agents.',
  );
  await expect(page.locator('#agents-title')).toContainText('100% agent native.');
  await expect(page.locator('.why-cell')).toHaveCount(4);
  await expect(page.locator('.why-lang')).toHaveCount(9);
  await expect(
    page.locator('a[href="/research/death-by-a-thousand-imports/"]').first(),
  ).toBeVisible();
  await expect(page.locator('#mission-title')).toContainText('We make it worthy of the world.');

  const video = page.locator('.why-film video');
  await expect(video).toHaveAttribute('preload', 'none');
  await expect(video.locator('source')).toHaveAttribute('src', '/video/archunit-everything.mp4');
  const film = await page.request.head('/video/archunit-everything.mp4');
  expect(film.status()).toBe(200);
  expect(film.headers()['content-type']).toBe('video/mp4');

  const missingAlt = await page.locator('img:not([alt])').count();
  expect(missingAlt).toBe(0);
});

test('why we exist keeps every section readable with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/why-we-exist/');
  await expect(page.locator('[data-why]')).not.toHaveClass(/why--animate/);
  await expect(page.locator('[data-agent-loop]')).not.toHaveClass(/is-playing/);
  await expect(page.locator('.agent-line').last()).toBeVisible();
  const hidden = await page.evaluate(
    () =>
      Array.from(document.querySelectorAll<HTMLElement>('[data-why-reveal]')).filter(
        (element) => Number(getComputedStyle(element).opacity) < 1,
      ).length,
  );
  expect(hidden).toBe(0);
});

test('why we exist keeps its content readable without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    ...(baseURL ? { baseURL } : {}),
  });
  const page = await context.newPage();
  await page.goto('/why-we-exist/');
  await expect(page.locator('.why-hundred__number')).toHaveText('100%');
  await expect(page.locator('.agent-line')).toHaveCount(9);
  await expect(page.locator('.agent-line').last()).toBeVisible();
  await expect(page.locator('.why-mission__display')).toBeVisible();
  await context.close();
});

test('research pages present the agent study and its PDF', async ({ page }) => {
  const indexResponse = await page.goto('/research/');
  expect(indexResponse?.status()).toBe(200);
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1);
  await page.locator('a[href="/research/death-by-a-thousand-imports/"]').first().click();

  await expect(page).toHaveURL(/\/research\/death-by-a-thousand-imports\/$/);
  await expect(page.locator('h1')).toHaveText('Death by a thousand imports.');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://www.archunit.net/research/death-by-a-thousand-imports/',
  );
  const schema = await page.locator('script[type="application/ld+json"]').textContent();
  expect(JSON.parse(schema ?? '{}')['@type']).toBe('ScholarlyArticle');
  await expect(page.locator('body')).not.toContainText(String.fromCodePoint(0x2014));
  await expect(
    page.locator('a[href="/research/death-by-a-thousand-imports.pdf"]').first(),
  ).toBeVisible();

  const pdf = await page.request.get('/research/death-by-a-thousand-imports.pdf');
  expect(pdf.status()).toBe(200);
  expect(pdf.headers()['content-type']).toBe('application/pdf');
  expect((await pdf.body()).subarray(0, 5).toString()).toBe('%PDF-');

  const missingAlt = await page.locator('img:not([alt])').count();
  expect(missingAlt).toBe(0);
});

test('the evidence films stay posters until someone presses play', async ({ page }) => {
  await page.goto('/why-architecture-tests/');
  const rows = page.locator('.evidence-row');
  await expect(rows).toHaveCount(9);
  await expect(rows.first()).toContainText('OpenAI');
  await expect(rows.last()).toContainText('Anthropic');
  await expect(page.locator('iframe')).toHaveCount(0);
  await expect(page.locator('body')).not.toContainText(String.fromCodePoint(0x2014));

  const spacex = page.locator('#team-spacex');
  const poster = spacex.locator('.video-facade__poster');
  await expect(poster).toHaveAttribute('href', 'https://www.youtube.com/watch?v=9nwLS0cElpE');
  await poster.click();
  await expect(spacex.locator('iframe')).toHaveAttribute(
    'src',
    /^https:\/\/www\.youtube-nocookie\.com\/embed\/9nwLS0cElpE\?autoplay=1/,
  );

  await page.locator('#team-shopify .video-facade__poster').click();
  await expect(page.locator('iframe')).toHaveCount(1);
  await expect(spacex.locator('.video-facade__poster')).toBeVisible();

  await page.goto('/');
  await expect(page.locator('.evidence-preview li')).toHaveCount(3);
  await expect(page.locator('a[href="/why-architecture-tests/#teams"]')).toBeVisible();
  await expect(page.locator('.evidence-preview iframe')).toHaveCount(0);
});

test('the new story and research pages do not overflow at 320px', async ({ page }) => {
  for (const route of ['/why-we-exist/', '/research/', '/research/death-by-a-thousand-imports/']) {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto(route);
    const fits = await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1,
    );
    expect(fits, route).toBe(true);
  }
});

test('stats, privacy, and thank-you pages expose intentional metadata', async ({ page }) => {
  await page.goto('/stats/');
  await expect(page.getByText('1,478', { exact: true })).toBeVisible();
  await expect(page.getByText('2,690,739', { exact: true })).toBeVisible();
  await expect(page.getByText('596,683', { exact: true })).toBeVisible();
  await expect(page.locator('.stars-row')).toHaveCount(9);
  await expect(page.locator('.downloads-table tbody tr')).toHaveCount(9);
  await expect(
    page.locator('.downloads-table tbody tr', { hasText: 'ArchUnitJava' }),
  ).toContainText('Publisher-only analytics');
  await expect(page.locator('.downloads-table tbody tr', { hasText: 'ArchUnitGo' })).toContainText(
    'No ecosystem download counter',
  );
  await expect(page.locator('.downloads-table tbody tr', { hasText: 'ArchUnitPHP' })).toContainText(
    'Published on Packagist',
  );

  await page.goto('/privacy/');
  await expect(page).toHaveTitle(/Privacy policy/);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /local theme/i);

  await page.goto('/thank-you/');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
});

test('every rendered image has an alt attribute', async ({ page }) => {
  for (const route of ['/', '/team/', '/team/lukas-niessen/', '/typescript/', '/go/']) {
    await page.goto(route);
    const missingAlt = await page.locator('img:not([alt])').count();
    expect(missingAlt).toBe(0);
  }
});

test('key pages do not overflow the viewport', async ({ page }) => {
  const failures: string[] = [];
  for (const route of [
    '/',
    '/team/',
    '/team/lukas-niessen/',
    '/typescript/',
    '/go/',
    '/blog/',
    '/how-archunit-works/',
    '/how-archunit-works/caching-and-performance/',
    '/how-archunit-works/cycle-detection-internals/',
    '/how-archunit-works/cross-language-extraction/',
    '/stats/',
    '/privacy/',
    '/blog/why-archunitts-exists/',
    '/why-architecture-tests/',
    '/enterprise/',
    '/resources/',
    '/mission/',
    '/principles/',
    '/why-we-exist/',
    '/research/',
    '/research/death-by-a-thousand-imports/',
  ]) {
    await page.goto(route);
    const dimensions = await page.evaluate(() => ({
      clientWidth: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
      offenders: Array.from(document.querySelectorAll<HTMLElement>('body *'))
        .map((element) => {
          const rect = element.getBoundingClientRect();
          return {
            selector: `${element.tagName.toLowerCase()}.${element.className}`,
            left: Math.round(rect.left * 10) / 10,
            right: Math.round(rect.right * 10) / 10,
          };
        })
        .filter((item) => item.left < -1 || item.right > document.documentElement.clientWidth + 1)
        .slice(0, 5),
    }));
    if (dimensions.scrollWidth > dimensions.clientWidth + 1) {
      failures.push(`${route}: ${JSON.stringify(dimensions)}`);
    }
  }
  expect(failures).toEqual([]);
});

test('unknown routes use the custom 404 page', async ({ page }) => {
  const response = await page.goto('/this-route-does-not-exist/');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: /not in the graph/i })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
});
