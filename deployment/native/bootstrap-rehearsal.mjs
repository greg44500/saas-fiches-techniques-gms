/** Strictly local rehearsal. Existing proof database is never reset. */
import { randomBytes } from 'node:crypto';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { FOUNDER_EMAIL, resolveLocalBootstrapTarget } from './bootstrap-contract.mjs';

const direct = process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url;
if (direct) {
    let stage = 'confirmation';
    try {
        const args = process.argv.slice(2);
        const target = resolveLocalBootstrapTarget(args);
        const { runBootstrap } = await import('./bootstrap-runtime.mjs');
        const result = await runBootstrap({ ...target, local: true,
            founderCredentials: { firstName: 'Fondateur', lastName: 'Recette', email: FOUNDER_EMAIL,
                password: 'Z7!q-' + randomBytes(32).toString('base64url') },
            args,
            onStage: (value) => { stage = value; },
        });
        console.log(JSON.stringify({ result: 'bootstrap-local-ok', ...result }, null, 2));
    } catch {
        console.error('Répétition refusée ou interrompue : ' + stage + '. Aucun reset automatique.');
        process.exitCode = 1;
    }
}
