const createTelemetryQueryService = (TelemetryModel) => {
    if (!TelemetryModel) {
        throw new Error('Telemetry model is required');
    }

    const getLatestBySensor = async (sensorId) => {
        if (!sensorId || typeof sensorId !== 'string' || !sensorId.trim()) {
            throw new Error('A valid sensorId is required');
        }

        return TelemetryModel.findOne({
            sensorId: sensorId.trim()
        })
            .sort({ timestamp: -1 })
            .lean();
    };

    const getHistory = async ({
        sensorId,
        deviceId,
        startDate,
        endDate,
        page = 1,
        limit = 50
    } = {}) => {
        if (!sensorId && !deviceId && !startDate && !endDate) {
            throw new Error('At least one filter is required');
        }

        if (sensorId !== undefined &&
            (typeof sensorId !== 'string' || !sensorId.trim())) {
            throw new Error('Invalid sensorId');
        }

        if (deviceId !== undefined &&
            (typeof deviceId !== 'string' || !deviceId.trim())) {
            throw new Error('Invalid deviceId');
        }

        if (!Number.isInteger(page) || page < 1) {
            throw new Error('Page must be a positive integer');
        }

        if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
            throw new Error('Limit must be between 1 and 100');
        }

        const filter = {};

        if (sensorId) filter.sensorId = sensorId.trim();
        if (deviceId) filter.deviceId = deviceId.trim();

        if (startDate || endDate) {
            const range = {};

            if (startDate) {
                const start = new Date(startDate);
                if (Number.isNaN(start.getTime())) {
                    throw new Error('Invalid startDate');
                }
                range.$gte = start;
            }

            if (endDate) {
                const end = new Date(endDate);
                if (Number.isNaN(end.getTime())) {
                    throw new Error('Invalid endDate');
                }
                range.$lte = end;
            }

            if (range.$gte && range.$lte &&
                range.$gte > range.$lte) {
                throw new Error('startDate cannot be after endDate');
            }

            filter.timestamp = range;
        }

        const skip = (page - 1) * limit;

        const [data, total] = await Promise.all([
            TelemetryModel.find(filter)
                .sort({ timestamp: -1 })
                .skip(skip)
                .limit(limit)
                .lean(),
            TelemetryModel.countDocuments(filter)
        ]);

        return {
            data,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit)
        };
    };

    return {
        getLatestBySensor,
        getHistory
    };
};

module.exports = createTelemetryQueryService;
