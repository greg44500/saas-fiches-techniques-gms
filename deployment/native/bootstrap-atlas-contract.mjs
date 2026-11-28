export const ATLAS_DB = 'fichepilot_beta';
export const ATLAS_MARKER = '__fichepilot_bootstrap_atlas';
// Only change after Core integration, review and explicit qualification.
const ATLAS_BOOTSTRAP_QUALIFIED = false;
export function assertAtlasBootstrapQualified() {
    if (!ATLAS_BOOTSTRAP_QUALIFIED) throw new Error('Bootstrap Atlas non qualifié');
}
const hostnamePattern = /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+\.mongodb\.net$/;
const allowed = new Map([
    ['retrywrites', (v) => v === 'true'], ['w', (v) => v === 'majority'],
    ['appname', (v) => v.trim() !== ''], ['authsource', (v) => v === 'admin'], ['tls', (v) => v === 'true'],
]);

/** Host must be independently verified in Atlas, not inferred from the supplied URI. */
export function assertAtlasTarget(uri, args) {
    try {
        if (args.length !== 2 || args[0] !== '--confirm-atlas-bootstrap' || !hostnamePattern.test(args[1])
            || typeof uri !== 'string' || uri !== uri.trim() || /[\s\\]/.test(uri)) throw new Error();
        // Do not accept a path normalized by URL (dot segments, encoding, fragment).
        if (!/^mongodb\+srv:\/\/[^@/?#]+@[^@/?#]+\/fichepilot_beta\?[^#]+$/.test(uri)) throw new Error();
        const parsed = new URL(uri);
        if (parsed.protocol !== 'mongodb+srv:' || parsed.hostname !== args[1] || parsed.port || parsed.hash
            || parsed.pathname !== '/' + ATLAS_DB || !decodeURIComponent(parsed.username).trim()
            || !decodeURIComponent(parsed.password).trim()) throw new Error();
        const seen = new Set();
        for (const [key, value] of parsed.searchParams) {
            const name = key.toLowerCase();
            if (seen.has(name) || !allowed.get(name)?.(value)) throw new Error();
            seen.add(name);
        }
        if (!seen.has('retrywrites') || !seen.has('w')) throw new Error();
        return ATLAS_DB;
    } catch {
        // URL/driver errors can contain the authenticated URI.
        throw new Error('Cible Atlas ou confirmation invalide');
    }
}

export function parseBootstrapInput(raw) {
    try {
        const input = JSON.parse(raw);
        const fields = ['uri', 'email', 'password', 'firstName', 'lastName'];
        if (!input || Object.keys(input).length !== fields.length
            || fields.some((key) => typeof input[key] !== 'string' || !input[key].trim())) throw new Error();
        return input;
    } catch {
        throw new Error('Secrets bootstrap invalides');
    }
}

export function assertAtlasConnection(name, hello) {
    if (name !== ATLAS_DB || (!hello.setName && hello.msg !== 'isdbgrid')
        || (hello.msg !== 'isdbgrid' && !hello.isWritablePrimary)) throw new Error('Topologie Atlas inattendue');
}
