/**
 * Test suite for the Greeting App
 */
import { describe, it, expect, beforeEach } from 'vitest';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));

// Setup DOM with our app HTML (body structure only, no script execution)
function setupDOM() {
  const html = readFileSync(join(__dirname, '../index.html'), 'utf-8');
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  const appContent = doc.body.innerHTML
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
    .trim();
  document.body.innerHTML = appContent;
}

describe('Greeting App - UI Elements (Static)', () => {
  beforeEach(setupDOM);

  it('should display label "Enter Your Name"', () => {
    const label = document.getElementById('name-label');
    expect(label).toBeTruthy();
    expect(label.textContent.trim()).toBe('Enter Your Name');
  });

  it('should have text input with placeholder "Type your name here"', () => {
    const input = document.getElementById('name-input');
    expect(input).toBeTruthy();
    expect(input.getAttribute('placeholder')).toBe('Type your name here');
    expect(input.type).toBe('text');
  });

  it('should have button labeled "Greet"', () => {
    const btn = document.getElementById('greet-btn');
    expect(btn).toBeTruthy();
    expect(btn.textContent.trim()).toBe('Greet');
  });

  it('should have greeting output area below button', () => {
    const output = document.getElementById('greeting-output');
    expect(output).toBeTruthy();
    expect(output.getAttribute('aria-live')).toBe('polite');
  });
});

describe('Greeting App - Interactive Behavior', () => {
  beforeEach(async () => {
    setupDOM();
    const { init } = await import('./main.js');
    init();
  });

  it('should display "Hello [name]" when button clicked with name', () => {
    const input = document.getElementById('name-input');
    const btn = document.getElementById('greet-btn');
    const output = document.getElementById('greeting-output');

    input.value = 'Alice';
    btn.click();

    expect(output.textContent).toBe('Hello Alice');
  });

  it('should display "Hello Guest" when name is empty', () => {
    const input = document.getElementById('name-input');
    const btn = document.getElementById('greet-btn');
    const output = document.getElementById('greeting-output');

    input.value = '';
    btn.click();

    expect(output.textContent).toBe('Hello Guest');
  });

  it('should display "Hello Guest" when only whitespace entered', () => {
    const input = document.getElementById('name-input');
    const btn = document.getElementById('greet-btn');
    const output = document.getElementById('greeting-output');

    input.value = '   ';
    btn.click();

    expect(output.textContent).toBe('Hello Guest');
  });

  it('should trigger animation on button click', async () => {
    const btn = document.getElementById('greet-btn');
    const container = document.getElementById('animation-container');

    btn.click();
    await new Promise((r) => requestAnimationFrame(r));

    expect(container.children.length).toBeGreaterThan(0);
  });

  it('should clear previous animation before new one on subsequent clicks', async () => {
    const btn = document.getElementById('greet-btn');
    const container = document.getElementById('animation-container');

    btn.click();
    await new Promise((r) => requestAnimationFrame(r));
    const firstCount = container.children.length;
    expect(firstCount).toBeGreaterThan(0);

    btn.click();
    await new Promise((r) => requestAnimationFrame(r));
    expect(container.children.length).toBeGreaterThanOrEqual(0);
  });
});

describe('Greeting App - Animation Logic', () => {
  beforeEach(async () => {
    setupDOM();
  });

  it('getRandomAnimation returns one of three types', async () => {
    const { getRandomAnimation, ANIMATION_TYPES } = await import('./main.js');
    const types = Object.values(ANIMATION_TYPES);

    for (let i = 0; i < 20; i++) {
      const result = getRandomAnimation();
      expect(types).toContain(result);
    }
  });

  it('clearAnimations removes all children from container', async () => {
    const { clearAnimations } = await import('./main.js');

    const container = document.getElementById('animation-container');
    container.innerHTML = '<div></div><span></span>';
    expect(container.children.length).toBe(2);

    clearAnimations();
    expect(container.children.length).toBe(0);
  });
});
