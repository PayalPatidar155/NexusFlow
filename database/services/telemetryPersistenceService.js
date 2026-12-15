const createTelemetryModel = require('../models/createTelemetryModel');

const createTelemetryPersistenceService = (mongoose, DeviceModel) => {
    if (!mongoose || !DeviceModel) {
        throw new Error('Mongoose and Device model are required');
    }

    const Telemetry = createTelemetryModel(mongoose);

    const saveTelemetry = async (payload) => {
        if (!payload || typeof payload !== 'object') {
            throw new Error('A telemetry payload is required');
        }

        const telemetry = new Telemetry({
            sensorId: payload.sensorId,
            deviceId: payload.deviceId,
            temperature: payload.temperature,
            pressure: payload.pressure,
            humidity: payload.humidity,
            timestamp: payload.timestamp || new Date()
        });

        const savedTelemetry = await telemetry.save();

        await DeviceModel.findOneAndUpdate(
            { deviceId: savedTelemetry.deviceId },
            {
                $set: {
                    status: 'online',
                    lastSeen: savedTelemetry.timestamp
                }
            },
            { returnDocument: 'after' }
        );

        return savedTelemetry;
    };

    return { saveTelemetry };
};

module.exports = createTelemetryPersistenceService;
