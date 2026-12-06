import { Router } from 'express';
import { checkMongoReadiness } from '../config/db.js';

const createHealthRouter = ({ checkMongo = checkMongoReadiness } = {}) => {
    const router = Router();

    // Preserve the public liveness response used by existing consumers.
    router.get('/', (req, res) => res.status(200).json({
        status: 'success',
        message: 'API opérationnelle',
    }));

    // Readiness is deliberately limited to HTTP lifecycle and MongoDB.
    router.get('/ready', async (req, res) => {
        res.set('Cache-Control', 'no-store');
        let ready = false;
        try {
            ready = !req.app.locals.isShuttingDown && await checkMongo();
        } catch {
            // Never expose a driver error or infrastructure details.
        }
        if (!ready || req.app.locals.isShuttingDown) {
            return res.status(503).json({ status: 'unavailable' });
        }
        return res.status(200).json({ status: 'ready' });
    });

    return router;
};

const healthRouter = createHealthRouter();

export { createHealthRouter, healthRouter };
