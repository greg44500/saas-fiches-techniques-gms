import express from 'express';
import request from 'supertest';
import { describe, expect, it } from 'vitest';

import { configureHttpTrustProxy } from '../../config/httpNetwork.config.js';
import { createApiRateLimiter } from '../../config/rateLimit.config.js';
import { requestContext } from '../../middlewares/requestContext.js';

const createApp = (mode) => {
    const app = express();
    configureHttpTrustProxy(app, mode);
    app.use(requestContext);
    app.use(createApiRateLimiter({
        limit: 1,
        windowMs: 60000,
        skip: () => false,
    }));
    app.get('/', (req, res) => res.json({
        ip: req.context.ipAddress,
        protocol: req.protocol,
    }));
    return app;
};

describe('Frontière HTTP du reverse proxy', () => {
    it('ignore les en-têtes transmis lorsque le proxy est désactivé', async () => {
        const app = createApp('none');
        // Inspect trust directly: the rate limiter also emits a validation
        // diagnostic when an unexpected X-Forwarded-For is received.
        const trust = app.get('trust proxy fn');
        expect(trust('127.0.0.1', 0)).toBe(false);
        expect(trust('203.0.113.10', 0)).toBe(false);
        expect(trust('::ffff:203.0.113.10', 0)).toBe(false);
        expect(trust('::ffff:198.51.100.20', 0)).toBe(false);
        const response = await request(app).get('/');
        expect(response.status).toBe(200);
        expect(response.body.protocol).toBe('http');
    });

    it('ne fait confiance qu’au premier pair loopback', () => {
        const app = createApp('loopback');
        const trust = app.get('trust proxy fn');
        expect(trust('127.0.0.1', 0)).toBe(true);
        expect(trust('::1', 0)).toBe(true);
        expect(trust('::ffff:127.0.0.1', 0)).toBe(true);
        expect(trust('127.0.0.1', 1)).toBe(false);
        expect(trust('203.0.113.10', 0)).toBe(false);
    });

    it('sépare les compteurs IP et conserve le contexte HTTPS du proxy', async () => {
        const app = createApp('loopback');
        const send = (ip) => request(app).get('/')
            .set('X-Forwarded-For', ip)
            .set('X-Forwarded-Proto', 'https');

        const first = await send('203.0.113.10');
        expect(first.status).toBe(200);
        expect(first.body).toEqual({ ip: '203.0.113.10', protocol: 'https' });
        expect((await send('203.0.113.10')).status).toBe(429);
        expect((await send('198.51.100.20')).status).toBe(200);
    });

    it('refuse un mode de confiance inconnu', () => {
        expect(() => configureHttpTrustProxy(express(), 'true')).toThrow();
    });
});
