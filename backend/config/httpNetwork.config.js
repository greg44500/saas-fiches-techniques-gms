/**
 * Configure the Express trust boundary before requestContext and rate limits.
 * Only the immediate local reverse proxy is trusted; it must sanitize headers.
 * The validated environment requires a loopback listener in this mode.
 */
const configureHttpTrustProxy = (app, mode) => {
    if (mode === 'none') {
        app.set('trust proxy', false);
        return;
    }

    if (mode !== 'loopback') {
        throw new Error('Mode de confiance proxy non pris en charge');
    }

    // Use Express's standard address matching, but never trust a second hop.
    app.set('trust proxy', 'loopback');
    const trustLoopback = app.get('trust proxy fn');
    app.set('trust proxy', (address, hop) => (
        hop === 0 && trustLoopback(address, hop)
    ));
};

export { configureHttpTrustProxy };
