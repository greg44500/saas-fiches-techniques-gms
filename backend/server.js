import { createServer } from 'node:http';

import { app } from './app.js';
import { connectDB, disconnectDB } from './config/db.js';
import { env } from './config/env.js';
import { createServerLifecycle } from './runtime/serverLifecycle.js';
import {
    temporaryFileMaintenanceService,
} from './services/storage/temporaryFileMaintenance.service.js';

const server = createServer(app);
const lifecycle = createServerLifecycle({
    server,
    listenOptions: { port: env.PORT, host: env.HTTP_BIND_HOST },
    connect: () => connectDB(env.MONGODB_URI),
    cleanup: () => temporaryFileMaintenanceService.runStartupCleanup(),
    disconnect: disconnectDB,
    markDraining: () => { app.locals.isShuttingDown = true; },
    setExitCode: (code) => { process.exitCode = code; },
    forceExit: (code) => process.exit(code),
});

// Register before startup so termination during connection is also handled.
process.on('SIGTERM', () => { void lifecycle.stop(); });
process.on('SIGINT', () => { void lifecycle.stop(); });

try {
    await lifecycle.start();
} catch {
    // Driver errors and bind errors may contain infrastructure details.
    console.error('Impossible de démarrer l’API.');
    await lifecycle.stop({ failed: true });
}
