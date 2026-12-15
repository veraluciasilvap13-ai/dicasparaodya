// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { createMemoryHistory, RouterProvider } from '@tanstack/react-router';
import { getRouter } from '../router';

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe('O pixel 2229654157646952 envia somente PageView', () => {
  it('O visitante abre a página e apenas o novo pixel recebe uma visita', async () => {
    const calls: unknown[][] = [];
    window.fbq = (...args: unknown[]) => { calls.push(args); };
    const router = getRouter();
    router.update({ context: router.options.context, history: createMemoryHistory({ initialEntries: ['/'] }) });
    await router.load();
    render(<RouterProvider router={router} />);
    await waitFor(() => expect(calls.some(call => call[1] === 'PageView')).toBe(true));
    expect(calls.filter(call => call[0] === 'init').map(call => call[1])).toEqual(['2229654157646952']);
    expect(calls.filter(call => call[0] === 'track').map(call => call[1])).toEqual(['PageView']);
  });
  it('O visitante clica no checkout e nenhum evento adicional é enviado à Meta', async () => {
    const calls: unknown[][] = [];
    window.fbq = (...args: unknown[]) => { calls.push(args); };
    const router = getRouter();
    router.update({ context: router.options.context, history: createMemoryHistory({ initialEntries: ['/'] }) });
    await router.load();
    render(<RouterProvider router={router} />);
    const player = document.querySelector('vturb-smartplayer');
    if (!player) throw new Error('O vídeo não foi montado.');
    Object.defineProperty(player, 'currentTime', { configurable: true, value: 2068 });
    const checkout = await screen.findByRole('link', { name: 'Voglio contribuire e sciogliere i miei nodi ora!' });
    checkout.addEventListener('click', event => event.preventDefault());
    fireEvent.click(checkout);
    expect(calls.filter(call => call[0] === 'track')).toEqual([]);
  });
});
