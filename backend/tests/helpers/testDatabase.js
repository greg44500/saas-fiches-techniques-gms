import mongoose from 'mongoose';

import { env } from '../../config/env.js';
import { assertConnectedTestDatabase, inspectTestMongoTarget } from '../../utils/testMongoTarget.js';

const getTarget = () => {
    if (env.NODE_ENV !== 'test') throw new Error('Sécurité MongoDB tests : NODE_ENV=test requis.');
    return inspectTestMongoTarget(env.MONGODB_URI, 'integration');
};

const connectTestDatabase = async () => {
    const target = getTarget();
    if (mongoose.connection.readyState === 0) {
        await mongoose.connect(target.uri, { serverSelectionTimeoutMS: 5000 });
    }
    assertConnectedTestDatabase(mongoose.connection, target);
};

const clearTestDatabase = async () => {
    // Check again immediately before every destructive cleanup.
    assertConnectedTestDatabase(mongoose.connection, getTarget());
    const collections = mongoose.connection.collections;
    for (const collection of Object.values(collections)) {
        await collection.deleteMany({});
    }
};

const disconnectTestDatabase = async () => {
    if (mongoose.connection.readyState !== 0) {
        await mongoose.connection.close();
    }
};

export { clearTestDatabase, connectTestDatabase, disconnectTestDatabase };
