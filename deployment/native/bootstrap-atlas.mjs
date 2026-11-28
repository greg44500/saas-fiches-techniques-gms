/** Atlas first installation, deliberately separate from the local rehearsal. */
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ATLAS_DB, ATLAS_MARKER, assertAtlasTarget, assertAtlasConnection, parseBootstrapInput } from './bootstrap-atlas-contract.mjs';

// Explicit release decision required after Core integration and security qualification.
// The current development branch cannot open an Atlas connection through this CLI.
const ATLAS_BOOTSTRAP_QUALIFIED = false;

async function readInput() {
    if (process.stdin.isTTY) throw new Error('Entrée protégée requise');
    const chunks = [];
    let length = 0;
    for await (const chunk of process.stdin) {
        length += chunk.length;
        if (length > 16384) throw new Error('Entrée trop longue');
        chunks.push(chunk);
    }
    return parseBootstrapInput(Buffer.concat(chunks).toString('utf8'));
}

const direct = process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url;
if (direct) {
    let stage = 'qualification';
    try {
        if (!ATLAS_BOOTSTRAP_QUALIFIED) throw new Error('Bootstrap Atlas non qualifié');
        stage = 'confirmation';
        if (process.platform !== 'linux' || !process.getuid || process.getuid() === 0) throw new Error('Compte Linux non root requis');
        const args = process.argv.slice(2);
        const { uri, ...founderCredentials } = await readInput();
        assertAtlasTarget(uri, args);
        const { runBootstrap } = await import('./bootstrap-runtime.mjs');
        const report = await runBootstrap({ uri, database: ATLAS_DB, markerName: ATLAS_MARKER, founderCredentials,
            local: false, assertConnected: assertAtlasConnection, onStage: (value) => { stage = value; } });
        console.log(JSON.stringify({ result: 'bootstrap-atlas-ok', ...report }, null, 2));
    } catch {
        console.error('Bootstrap Atlas refusé ou interrompu : ' + stage + '. Aucun reset automatique.');
        process.exitCode = 1;
    }
}
