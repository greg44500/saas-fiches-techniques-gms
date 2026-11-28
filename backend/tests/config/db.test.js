import {
    afterEach,
    describe,
    expect,
    it,
    vi,
} from 'vitest';
import mongoose from 'mongoose';

import {
    buildMongoConnectionOptions,
    checkMongoReadiness,
    connectDB,
} from '../../config/db.js';


describe('buildMongoConnectionOptions', () => {
    it('désactive autoIndex en production', () => {
        expect(
            buildMongoConnectionOptions('production'),
        ).toEqual({
            autoIndex: false,
        });
    });

    it('conserve autoIndex en développement et en test', () => {
        expect(
            buildMongoConnectionOptions('development'),
        ).toEqual({
            autoIndex: true,
        });

        expect(
            buildMongoConnectionOptions('test'),
        ).toEqual({
            autoIndex: true,
        });
    });
});


describe('connectDB', () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('refuse les connexions de test distantes avant le driver', async () => {
        const connectSpy = vi.spyOn(mongoose, 'connect').mockResolvedValue(mongoose);
        await expect(connectDB('mongodb://server.example.invalid:27017/saas_core_test?replicaSet=rs0')).rejects.toThrow('Sécurité MongoDB tests');
        expect(connectSpy).not.toHaveBeenCalled();
    });

    it('propage une erreur de connexion sans la journaliser ni quitter le processus', async () => {
        const error = new Error('connection failed');
        const connectSpy = vi
            .spyOn(mongoose, 'connect')
            .mockRejectedValue(error);
        const consoleErrorSpy = vi
            .spyOn(console, 'error')
            .mockImplementation(() => {});
        const exitSpy = vi
            .spyOn(process, 'exit')
            .mockImplementation(() => undefined);

        await expect(
            connectDB('mongodb://127.0.0.1:27017/saas_core_test?replicaSet=rs0'),
        ).rejects.toBe(error);

        expect(connectSpy).toHaveBeenCalledWith(
            'mongodb://127.0.0.1:27017/saas_core_test?replicaSet=rs0&directConnection=true',
            {
                autoIndex: true,
            },
        );
        expect(consoleErrorSpy).not.toHaveBeenCalled();
        expect(exitSpy).not.toHaveBeenCalled();
    });
});


describe('checkMongoReadiness', () => {
    it('refuse une connexion non établie sans effectuer de ping', async () => {
        const admin = vi.fn();
        expect(await checkMongoReadiness({
            readyState: 0, db: { admin },
        })).toBe(false);
        expect(admin).not.toHaveBeenCalled();
    });

    it('exécute uniquement un ping avec un délai driver borné', async () => {
        const command = vi.fn().mockResolvedValue({ ok: 1 });
        const connection = { readyState: 1, db: { admin: () => ({ command }) } };
        expect(await checkMongoReadiness(connection)).toBe(true);
        expect(command).toHaveBeenCalledExactlyOnceWith(
            { ping: 1 }, { timeoutMS: 1500 },
        );
    });

    it('retourne false si la sonde échoue', async () => {
        const command = vi.fn().mockRejectedValue(new Error('secret-uri'));
        expect(await checkMongoReadiness({
            readyState: 1, db: { admin: () => ({ command }) },
        })).toBe(false);
    });
});
