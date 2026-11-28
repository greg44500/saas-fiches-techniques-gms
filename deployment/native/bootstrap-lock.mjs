import { assertVirginCollections } from './bootstrap-contract.mjs';

export const LOCK_ID = 'first-install-v1';
const writeConcern = { w: 'majority' };
const stages = Object.freeze(['schema-indexes', 'operational-indexes', 'system-seeds', 'founder',
    'global-governance', 'reference-v9', 'prices-v3', 'invariants']);

/** Exclusive only among cooperating bootstrap processes. Other writers must be stopped. */
export async function runLockedBootstrap({ db, names, markerName, onStage, execute }) {
    assertVirginCollections(await names());
    const marker = db.collection(markerName);
    // The implicit collection's unique _id index arbitrates concurrent inserts.
    // If the acknowledgement is lost, fail closed; never try to acquire again.
    const inserted = await marker.insertOne({ _id: LOCK_ID, status: 'started', stage: 'virgin-lock',
        startedAt: new Date() }, { writeConcern });
    if (!inserted.acknowledged) throw new Error('Verrou non confirmé');
    let stage = 'virgin-lock';
    const update = async (values) => {
        const result = await marker.updateOne({ _id: LOCK_ID, status: 'started' }, { $set: values }, { writeConcern });
        if (!result.acknowledged || result.matchedCount !== 1) throw new Error('Marqueur incohérent');
    };
    try {
        const after = await names();
        if (after.length !== 1 || after[0] !== markerName) throw new Error('Écriture concurrente externe');
        let next = 0;
        const advance = async (value) => {
            if (value !== stages[next]) throw new Error('Ordre du bootstrap incohérent');
            stage = value;
            onStage(stage);
            await update({ stage, updatedAt: new Date() });
            next++;
        };
        const report = await execute(advance);
        if (next !== stages.length) throw new Error('Bootstrap incomplet');
        await update({ status: 'complete', stage: 'complete', completedAt: new Date(), report });
        return report;
    } catch (error) {
        // Never update another process's marker; never overwrite a completed run.
        // A crash or lost connection may leave "started", which also forbids replay.
        try { await update({ status: 'failed', stage, failedAt: new Date() }); } catch { /* preserve existing evidence */ }
        throw error;
    }
}
