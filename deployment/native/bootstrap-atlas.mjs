/** Atlas first installation, deliberately separate from the local rehearsal. */
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ATLAS_DB, ATLAS_MARKER, assertAtlasTarget, assertAtlasBootstrapQualified, parseBootstrapInput } from './bootstrap-atlas-contract.mjs';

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
        assertAtlasBootstrapQualified();
        stage = 'confirmation';
        if (process.platform !== 'linux' || !process.getuid || process.getuid() === 0) throw new Error('Compte Linux non root requis');
        const args = process.argv.slice(2);
        const { uri, ...founderCredentials } = await readInput();
        assertAtlasTarget(uri, args);
        const { runBootstrap } = await import('./bootstrap-runtime.mjs');
        const report = await runBootstrap({ uri, database: ATLAS_DB, markerName: ATLAS_MARKER, founderCredentials,
            local: false, args, onStage: (value) => { stage = value; } });
        console.log(JSON.stringify({ result: 'bootstrap-atlas-ok', ...report }, null, 2));
    } catch {
        console.error('Bootstrap Atlas refusé ou interrompu : ' + stage + '. Aucun reset automatique.');
        process.exitCode = 1;
    }
}
