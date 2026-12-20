// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, render, screen, waitFor } from '@testing-library/react';
import { createMemoryHistory, RouterProvider } from '@tanstack/react-router';
import { getRouter } from '../router';

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

async function openPage() {
  const router = getRouter();
  router.update({ context: router.options.context, history: createMemoryHistory({ initialEntries: ['/'] }) });
  await router.load();
  render(<RouterProvider router={router} />);
  await waitFor(() => expect(document.querySelector('vturb-smartplayer')).not.toBeNull());
  // Allow the observer to attach to the newly mounted player.
  await act(async () => {});
  return document.querySelector('vturb-smartplayer') as HTMLElement;
}
const buttonName = 'Voglio contribuire e sciogliere i miei nodi ora!';
function playback(player: HTMLElement, time: number) {
  act(() => { player.dispatchEvent(new CustomEvent('video:timeupdate', { detail: { time } })); });
}

describe('O botão de checkout aparece aos 33:00 do vídeo, inclusive no celular', () => {
  it('O visitante assiste até 32:59 e o botão continua escondido', async () => {
    const player = await openPage();
    playback(player, 1979);
    expect(screen.queryByRole('link', { name: buttonName })).toBeNull();
  });
  it('O visitante chega a 33:00 no celular e o botão aparece mesmo com o relógio consultável atrasado', async () => {
    const player = await openPage();
    Object.defineProperty(player, 'currentTime', { configurable: true, value: 0 });
    playback(player, 1980);
    const button = await screen.findByRole('link', { name: buttonName });
    expect(button.getAttribute('href')).toBe('https://pay.hotmart.com/R107974728Q?checkoutMode=10');
  });
  it('O visitante retoma o vídeo depois de 33:00 e o botão aparece', async () => {
    const player = await openPage();
    Object.defineProperty(player, 'currentTime', { configurable: true, value: 2100 });
    act(() => { player.dispatchEvent(new Event('player:ready')); });
    expect(await screen.findByRole('link', { name: buttonName })).toBeTruthy();
  });
  it('O visitante volta à página depois de 33:00 em tela cheia e o botão aparece', async () => {
    const player = await openPage();
    Object.defineProperty(player, 'currentTime', { configurable: true, value: 1980 });
    act(() => { document.dispatchEvent(new Event('visibilitychange')); });
    expect(await screen.findByRole('link', { name: buttonName })).toBeTruthy();
  });
  it('O visitante volta para um trecho anterior depois de ver a oferta e o botão permanece disponível', async () => {
    const player = await openPage();
    playback(player, 1980);
    await screen.findByRole('link', { name: buttonName });
    playback(player, 100);
    expect(screen.getByRole('link', { name: buttonName })).toBeTruthy();
  });
  it('O visitante carrega um player ainda não pronto e o botão espera a reprodução chegar a 33:00', async () => {
    const player = await openPage();
    Object.defineProperty(player, 'currentTime', { configurable: true, get: () => { throw new Error('Player ainda não pronto'); } });
    act(() => { document.dispatchEvent(new Event('visibilitychange')); });
    expect(screen.queryByRole('link', { name: buttonName })).toBeNull();
    playback(player, 1980);
    expect(await screen.findByRole('link', { name: buttonName })).toBeTruthy();
  });
});