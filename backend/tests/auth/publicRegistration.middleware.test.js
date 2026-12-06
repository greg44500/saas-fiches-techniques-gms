import express from 'express';
import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';
import { createPublicRegistrationGuard } from '../../modules/auth/publicRegistration.middleware.js';

describe('Inscription publique configurable', () => {
    it.each([false, undefined])('refuse le parcours public en mode %s sans appeler le handler', async (enabled) => {
        const handler = vi.fn((_req, res) => res.sendStatus(201));
        const app = express();
        app.post('/register', createPublicRegistrationGuard(enabled), handler);
        const response = await request(app).post('/register');
        expect(response.status).toBe(403);
        expect(handler).not.toHaveBeenCalled();
    });

    it('laisse passer le parcours public quand il est activé', async () => {
        const app = express();
        app.post('/register', createPublicRegistrationGuard(true), (_req, res) => res.sendStatus(201));
        expect((await request(app).post('/register')).status).toBe(201);
    });
});
