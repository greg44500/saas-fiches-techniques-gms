/**
 * Owns startup/shutdown ordering without handling process signals directly.
 * Keep MongoDB connected while HTTP requests drain; a hard deadline belongs
 * to the process entrypoint, not to application request handlers.
 */
const createServerLifecycle = ({
    server,
    listenOptions,
    connect,
    cleanup,
    disconnect,
    markDraining,
    logger = console,
    setExitCode,
    forceExit,
    shutdownTimeoutMs = 25000,
}) => {
    let starting;
    let stopping;
    let draining = false;

    // A runtime HTTP error must drain dependencies instead of becoming an
    // unhandled EventEmitter error carrying arbitrary infrastructure details.
    const onRuntimeError = () => {
        logger.error('Erreur HTTP après démarrage.');
        void stop({ failed: true });
    };

    const listen = () => new Promise((resolve, reject) => {
        const onError = (error) => reject(error);
        server.once('error', onError);
        server.listen(listenOptions, () => {
            server.removeListener('error', onError);
            server.on('error', onRuntimeError);
            resolve();
        });
    });

    const start = () => {
        if (draining) return Promise.resolve();
        starting ??= (async () => {
            await connect();
            if (draining) return;
            await cleanup();
            if (draining) return;
            await listen();
            if (!draining) logger.info('API démarrée.');
        })();
        return starting;
    };

    const stop = ({ failed = false } = {}) => {
        if (failed) setExitCode(1);
        if (stopping) return stopping;
        draining = true;
        markDraining();
        stopping = (async () => {
            const deadline = setTimeout(() => {
                logger.error('Délai maximal d’arrêt dépassé.');
                forceExit(1);
            }, shutdownTimeoutMs);
            try {
                // A signal may arrive during Mongo connection or cleanup.
                await starting?.catch(() => {});
                if (server.listening) {
                    try {
                        await new Promise((resolve, reject) => {
                            server.close((error) => {
                                if (error) reject(error);
                                else resolve();
                            });
                        });
                    } catch {
                        setExitCode(1);
                        logger.error('Échec de fermeture HTTP.');
                    }
                }
                await disconnect();
                logger.info('Arrêt des dépendances terminé.');
            } catch {
                setExitCode(1);
                logger.error('Échec de fermeture des dépendances.');
            } finally {
                clearTimeout(deadline);
            }
        })();
        return stopping;
    };

    return { start, stop };
};

export { createServerLifecycle };
