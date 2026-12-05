import express from 'express';
import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';

vi.mock('../../config/env.js', async (importOriginal) => {
    const original = await importOriginal();
    return { ...original, env: { ...original.env, PUBLIC_REGISTRATION_ENABLED: false } };
});

vi.mock('../../modules/auth/auth.service.js', () => ({
    changeUserPassword: vi.fn(),
    forgotUserPassword: vi.fn(),
    loginUser: vi.fn(),
    registerUser: vi.fn(),
    resetUserPassword: vi.fn(),
}));

import { authRouter } from '../../modules/auth/auth.routes.js';
import { registerUser } from '../../modules/auth/auth.service.js';

describe('Routes Auth : inscription sur invitation', () => {
    const app = express();
    app.use(express.json());
    app.use('/api/auth', authRouter);

    it('annonce la fermeture et refuse la route réelle avant toute création', async () => {
        const policy = await request(app).get('/api/auth/registration-policy');
        expect(policy.status).toBe(200);
        expect(policy.body.data.publicRegistrationEnabled).toBe(false);
        const response = await request(app).post('/api/auth/register').send({
            firstName: 'Beta',
            lastName: 'User',
            email: 'uninvited@example.test',
            password: 'Cobalt river quartz 2026 # Example',
            legalAccepted: true,
        });
        expect(response.status).toBe(403);
        expect(registerUser).not.toHaveBeenCalled();
        expect((await request(app).get('/api/auth/password-policy')).status).toBe(200);
    });
});
