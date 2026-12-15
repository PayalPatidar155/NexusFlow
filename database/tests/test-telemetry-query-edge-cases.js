const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Telemetry = require('../models/Telemetry');
const createTelemetryQueryService = require('../services/telemetryQueryService');

const run = async () => {
    try {
        await connectDB();

        const service = createTelemetryQueryService(Telemetry);

        const empty = await service.getHistory({
            sensorId: 'NON_EXISTENT_QUERY_SENSOR'
        });

        if (empty.total !== 0 || empty.data.length !== 0) {
            throw new Error('Empty result test failed');
        }
        console.log('PASS: Empty results');

        const maxLimit = await service.getHistory({
            sensorId: 'QUERY_TEST_SENSOR',
            limit: 100
        });
        console.log('PASS: Maximum page limit accepted');

        const cases = [
            [{ sensorId: 'TEST', startDate: 'invalid-date' }, 'Invalid date rejected'],
            [{ sensorId: 'TEST', startDate: '2026-12-15', endDate: '2026-12-14' }, 'Reversed date range rejected'],
            [{}, 'Missing filters rejected'],
            [{ sensorId: 'TEST', limit: 101 }, 'Excessive page limit rejected']
        ];

        for (const [input, label] of cases) {
            let rejected = false;
            try {
                await service.getHistory(input);
            } catch {
                rejected = true;
            }

            if (!rejected) throw new Error(label + ' failed');
            console.log('PASS: ' + label);
        }

        console.log('ALL QUERY EDGE CASES PASSED');
    } catch (error) {
        console.error('FAIL:', error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

run();
