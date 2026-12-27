import { expect, test } from 'bun:test';
import { providerMark, squareButton } from './square-button';

const google = { id: 'google', label: 'Google' };
const settled = () => new Promise(done => setTimeout(done, 0));

test('each with their logo, and it says who it is to who cannot see it', () => {
    for (const id of ['mastodon', 'google', 'apple', 'github', 'azure', 'atproto']) {
        const { element } = squareButton({ id, label: `Sign in: ${id}` }, () => {});
        expect(element.querySelectorAll('svg path').length).toBeGreaterThan(0);
        expect(element.textContent).toBe('');
        expect(element.getAttribute('aria-label')).toBe(`Sign in: ${id}`);
    }
});

test('a logo is drawn anew for each button that wears it', () => {
    expect(providerMark('google')).not.toBe(providerMark('google'));
});

test('a provider nobody has drawn a logo for wears its name', () => {
    expect(providerMark('nobody')).toBeNull();
    expect(squareButton({ id: 'nobody', label: 'Nobody' }, () => {}).element.textContent).toBe('Nobody');
});

test('what failed is said beside it, and the logo stays', async () => {
    const place = document.createElement('div');
    const { element } = squareButton(google, () => { throw new Error('laye is still starting'); });
    place.append(element);
    element.click();
    await settled();
    expect(element.nextElementSibling?.textContent).toBe('laye is still starting');
    expect(element.querySelector('svg')).not.toBeNull();
});
