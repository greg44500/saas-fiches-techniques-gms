import { EventEmitter } from 'node:events';
import { describe, expect, it, vi } from 'vitest';

import { createServerLifecycle } from '../../runtime/serverLifecycle.js';

const setup = (overrides = {}) => {
    const server = new EventEmitter();
    const calls = [];
    server.listening = false;
    server.listen = vi.fn((options, callback) => {
        calls.push('listen');
        server.listening = true;
        callback();
    });
    server.close = vi.fn((callback) => {
        calls.push('close');
        server.listening = false;
        callback();
    });
    const options = {
        server,
        listenOptions: { port: 5000, host: '127.0.0.1' },
        connect: vi.fn(async () => { calls.push('connect'); }),
        cleanup: vi.fn(async () => { calls.push('cleanup'); }),
        disconnect: vi.fn(async () => { calls.push('disconnect'); }),
        markDraining: vi.fn(() => { calls.push('draining'); }),
        logger: { info: vi.fn(), error: vi.fn() },
        setExitCode: vi.fn(),
        forceExit: vi.fn(),
        ...overrides,
    };
    return { lifecycle: createServerLifecycle(options), options, calls, server };
};

describe('Cycle de vie du serveur', () => {
    it('initialise MongoDB puis écoute et ferme HTTP avant MongoDB', async () => {
        const { lifecycle, calls, server, options } = setup();
        await lifecycle.start();
        expect(server.listen).toHaveBeenCalledWith(
            options.listenOptions, expect.any(Function),
        );
        const stop = lifecycle.stop();
        expect(lifecycle.stop()).toBe(stop);
        await stop;
        expect(calls).toEqual([
            'connect', 'cleanup', 'listen', 'draining', 'close', 'disconnect',
        ]);
        expect(options.forceExit).not.toHaveBeenCalled();
    });

    it('ne démarre pas HTTP si un arrêt arrive durant la connexion', async () => {
        let release;
        const connecting = new Promise((resolve) => { release = resolve; });
        const { lifecycle, server, options } = setup({
            connect: vi.fn(() => connecting),
        });
        const start = lifecycle.start();
        const stop = lifecycle.stop();
        release();
        await start;
        await stop;
        expect(server.listen).not.toHaveBeenCalled();
        expect(options.cleanup).not.toHaveBeenCalled();
        expect(options.disconnect).toHaveBeenCalledOnce();
    });

    it('nettoie la connexion après échec de démarrage sans exposer le secret', async () => {
        const { lifecycle, server, options } = setup({
            connect: vi.fn().mockRejectedValue(new Error('secret-uri')),
        });
        await expect(lifecycle.start()).rejects.toThrow('secret-uri');
        await lifecycle.stop({ failed: true });
        expect(server.listen).not.toHaveBeenCalled();
        expect(options.disconnect).toHaveBeenCalledOnce();
        expect(options.setExitCode).toHaveBeenCalledWith(1);
        expect(JSON.stringify(options.logger.error.mock.calls)).not.toContain('secret-uri');
    });

    it('traite une erreur de liaison HTTP et ferme MongoDB', async () => {
        const { lifecycle, server, options } = setup();
        server.listen.mockImplementation(() => {
            server.emit('error', new Error('EADDRINUSE'));
        });
        await expect(lifecycle.start()).rejects.toThrow('EADDRINUSE');
        await lifecycle.stop({ failed: true });
        expect(server.close).not.toHaveBeenCalled();
        expect(options.disconnect).toHaveBeenCalledOnce();
        expect(options.setExitCode).toHaveBeenCalledWith(1);
    });

    it('traite une erreur HTTP après écoute sans exposer son contenu', async () => {
        const { lifecycle, server, options, calls } = setup();
        await lifecycle.start();
        server.emit('error', new Error('private-runtime-details'));
        await lifecycle.stop();
        expect(calls).toEqual(['connect', 'cleanup', 'listen', 'draining', 'close', 'disconnect']);
        expect(options.setExitCode).toHaveBeenCalledWith(1);
        expect(JSON.stringify(options.logger.error.mock.calls)).not.toContain('private-runtime-details');
    });

    it('ferme MongoDB même si la fermeture HTTP échoue', async () => {
        const { lifecycle, server, options } = setup();
        await lifecycle.start();
        server.close.mockImplementation((callback) => callback(new Error('secret')));
        await lifecycle.stop();
        expect(options.disconnect).toHaveBeenCalledOnce();
        expect(options.setExitCode).toHaveBeenCalledWith(1);
        expect(JSON.stringify(options.logger.error.mock.calls)).not.toContain('secret');
    });

    it('force une sortie non nulle si une opération dépasse le délai', async () => {
        vi.useFakeTimers();
        let release;
        try {
            const { lifecycle, options } = setup({
                shutdownTimeoutMs: 100,
                disconnect: () => new Promise((resolve) => { release = resolve; }),
            });
            await lifecycle.start();
            const stop = lifecycle.stop();
            await vi.advanceTimersByTimeAsync(100);
            expect(options.forceExit).toHaveBeenCalledWith(1);
            release();
            await stop;
        } finally {
            vi.useRealTimers();
        }
    });
});
