// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import { createMemoryHistory, RouterProvider } from '@tanstack/react-router';
import { getRouter } from '../router';

const NEW_PIXEL_ID = '6b22c3cbc2adbd25bc3238ef';
const OLD_PIXEL_ID = '6aef3e8e7305e31b17d9718e';
const PIXEL_SCRIPT_URL = 'https://cdn.utmify.com.br/scripts/pixel/pixel.js';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  delete (window as unknown as { pixelId?: string }).pixelId;
});

async function openPage() {
  const router = getRouter();
  router.update({
    context: router.options.context,
    history: createMemoryHistory({ initialEntries: ['/'] }),
  });
  await router.load();
  render(<RouterProvider router={router} />);
  const source = document.getElementById('utmify-advertising-source');
  if (!source?.textContent) throw new Error('O script da UTMify não está na página.');
  return source.textContent;
}

function installedPixelId(payload: string) {
  (0, eval)(payload);
  return (window as unknown as { pixelId?: string }).pixelId;
}

describe('A página envia as visitas à UTMify com o pixel 6b22c3cbc2adbd25bc3238ef', () => {
  it('O visitante abre a página e o pixel novo da UTMify é ativado', async () => {
    const payload = await openPage();
    expect(installedPixelId(payload)).toBe(NEW_PIXEL_ID);
    const loaded = [...document.head.querySelectorAll('script[src]')].map(
      (script) => script.getAttribute('src'),
    );
    expect(loaded).toContain(PIXEL_SCRIPT_URL);
  });

  it('O visitante abre a página e o pixel antigo da UTMify não é ativado', async () => {
    const payload = await openPage();
    expect(payload).not.toContain(OLD_PIXEL_ID);
    expect(installedPixelId(payload)).toBe(NEW_PIXEL_ID);
  });
});
