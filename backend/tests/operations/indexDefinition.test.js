import { describe, expect, it } from 'vitest';
import { matchesOperationalIndex, operationalIndexExists } from '../../migrations/indexDefinition.js';

const key = { status: 1, createdAt: -1 };
const name = 'expected';
const index = { name, key, v: 2 };

describe('définition des index opérationnels', () => {
    it('accepte un index équivalent indépendamment de son nom', () => {
        expect(operationalIndexExists([{ ...index, name: 'legacy' }], key, name)).toBe(true);
        expect(operationalIndexExists([], key, name)).toBe(false);
    });
    it.each([{ key: { createdAt: -1, status: 1 } }, { unique: true }, { sparse: true },
        { hidden: true }, { expireAfterSeconds: 0 }, { partialFilterExpression: { status: 'active' } },
        { collation: { locale: 'fr' } }, { prepareUnique: true }])('refuse une définition différente', (patch) => {
        expect(matchesOperationalIndex({ ...index, ...patch }, key)).toBe(false);
        expect(() => operationalIndexExists([{ ...index, ...patch }], key, name)).toThrow('incompatible');
    });
    it('refuse un nom en conflit même si un autre index est équivalent', () => {
        expect(() => operationalIndexExists([{ ...index, unique: true }, { ...index, name: 'legacy' }], key, name)).toThrow();
    });
    it('refuse des clés identiques mais des options incompatibles sous un autre nom', () => {
        expect(() => operationalIndexExists([{ ...index, name: 'legacy', hidden: true }], key, name)).toThrow();
    });
    it('compare le filtre partiel attendu dans les deux sens', () => {
        const filter = { status: 'deleted' };
        expect(matchesOperationalIndex({ ...index, partialFilterExpression: filter }, key, filter)).toBe(true);
        expect(matchesOperationalIndex(index, key, filter)).toBe(false);
    });
});
