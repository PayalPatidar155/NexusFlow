const mongoose = require('mongoose');
const connectDB = require('../config/db');

async function setTelemetryRetention() {
    try {
        await connectDB();

        const db = mongoose.connection.db;
        const collectionName = 'telemetry';
        const retentionSeconds = 30 * 24 * 60 * 60;

        const collection = await db
            .listCollections({ name: collectionName })
            .next();

        if (!collection || !collection.options.timeseries) {
            throw new Error('Telemetry Time-Series collection not found');
        }

        await db.command({
            collMod: collectionName,
            expireAfterSeconds: retentionSeconds
        });

        const updatedCollection = await db
            .listCollections({ name: collectionName })
            .next();

        if (
            updatedCollection.options.expireAfterSeconds !== retentionSeconds
        ) {
            throw new Error('Retention policy verification failed');
        }

        console.log('PASS: Telemetry retention policy configured');
        console.log('Retention period: 30 days');
        console.log('Retention seconds:', retentionSeconds);

    } catch (error) {
        console.error('Retention configuration failed:', error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

setTelemetryRetention();