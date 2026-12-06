import express from 'express';
import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';

import { createHealthRouter } from '../../routes/health.routes.js';

const setup = (checkMongo) => {
    const app = express();
    app.use('/api/health', createHealthRouter({ checkMongo }));
    return app;
};

describe('Readiness MongoDB', () => {
    it('maintient le liveness même si MongoDB est indisponible', async () => {
        const checkMongo = vi.fn().mockResolvedValue(false);
        const app = setup(checkMongo);
        const live = await request(app).get('/api/health');
        expect(live.status).toBe(200);
        expect(checkMongo).not.toHaveBeenCalled();
        const ready = await request(app).get('/api/health/ready');
        expect(ready.status).toBe(503);
        expect(ready.body).toEqual({ status: 'unavailable' });
        expect(ready.headers['cache-control']).toBe('no-store');
    });

    it('confirme la readiness quand la sonde répond', async () => {
        const response = await request(setup(async () => true))
            .get('/api/health/ready');
        expect(response.status).toBe(200);
        expect(response.body).toEqual({ status: 'ready' });
    });

    it('refuse la readiness pendant un arrêt sans interroger MongoDB', async () => {
        const checkMongo = vi.fn();
        const app = setup(checkMongo);
        app.locals.isShuttingDown = true;
        const response = await request(app).get('/api/health/ready');
        expect(response.status).toBe(503);
        expect(checkMongo).not.toHaveBeenCalled();
    });

    it('masque les erreurs techniques de la sonde', async () => {
        const app = setup(async () => { throw new Error('secret-uri'); });
        const response = await request(app).get('/api/health/ready');
        expect(response.status).toBe(503);
        expect(response.body).toEqual({ status: 'unavailable' });
    });
});
