/**
 * Local integration/E2E profile. No DNS, SRV, multiple hosts or arbitrary
 * driver options. Direct connection prevents replica-set peer discovery.
 * Shared by the test runner, cleanup helpers and E2E preparation.
 */
export function inspectTestMongoTarget(uri, mode) {
    const refused = () => new Error('Sécurité MongoDB tests : cible locale dédiée invalide.');
    if (typeof uri !== 'string' || !['integration', 'e2e'].includes(mode)) throw refused();
    const match = /^mongodb:\/\/127\.0\.0\.1:([1-9][0-9]{0,4})\/([a-zA-Z0-9_-]+)\?([^#\s]+)$/.exec(uri);
    if (!match || Number(match[1]) > 65535) throw refused();
    const [, port, database, query] = match;
    const suffix = mode === 'e2e' ? '_e2e_test' : '_test';
    if (!database.endsWith(suffix)
        || database.length > 63 || database.length <= suffix.length
        || /(?:^|[_-])bootstrap(?:$|[_-])/i.test(database)
        || (mode === 'integration' && /(?:^|[_-])e2e(?:$|[_-])/i.test(database))) throw refused();

    const options = new Map();
    for (const part of query.split('&')) {
        const pair = /^(replicaSet|directConnection)=(rs0|true)$/.exec(part);
        if (!pair || options.has(pair[1])) throw refused();
        options.set(pair[1], pair[2]);
    }
    if (options.get('replicaSet') !== 'rs0'
        || (options.has('directConnection') && options.get('directConnection') !== 'true')) throw refused();
    return Object.freeze({
        database, host: '127.0.0.1', port: Number(port),
        uri: 'mongodb://127.0.0.1:' + port + '/' + database + '?replicaSet=rs0&directConnection=true',
    });
}

/** Verify the effective default connection, not only the configured URI. */
export function assertConnectedTestDatabase(connection, target) {
    const options = connection.getClient()?.options;
    if (connection.readyState !== 1 || connection.db?.databaseName !== target.database
        || connection.host !== target.host || connection.port !== target.port
        || options?.directConnection !== true || options?.replicaSet !== 'rs0') {
        throw new Error('Sécurité MongoDB tests : connexion effective incohérente.');
    }
}
