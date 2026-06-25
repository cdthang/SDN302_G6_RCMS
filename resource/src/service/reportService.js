const Report = require('../model/reportModel');

const getAllReports = async () => {
    return Report.find().sort({ createdAt: -1 });
};

const getReportById = async (id) => {
    return Report.findById(id);
};

const processReportById = async (id, processData) => {
    const updateData = { ...processData };

    if (updateData.status === 'RESOLVED' && !updateData.resolvedAt) {
        updateData.resolvedAt = new Date();
    }

    if (updateData.status && updateData.status !== 'RESOLVED') {
        updateData.resolvedAt = null;
    }

    if (Object.prototype.hasOwnProperty.call(updateData, 'resolution') && !updateData.resolution) {
        updateData.resolution = null;
    }

    return Report.findByIdAndUpdate(id, updateData, {
        new: true,
        runValidators: true
    });
};

module.exports = {
    getAllReports,
    getReportById,
    processReportById
};
