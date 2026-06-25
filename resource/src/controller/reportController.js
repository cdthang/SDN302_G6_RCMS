const mongoose = require('mongoose');
const reportService = require('../service/reportService');

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const getAllReports = async (req, res) => {
    try {
        const reports = await reportService.getAllReports();

        return res.status(200).json({
            message: 'Lay danh sach bao cao thanh cong',
            data: reports
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Loi server',
            error: error.message
        });
    }
};

const getReportById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!isValidObjectId(id)) {
            return res.status(400).json({
                message: 'Id khong hop le'
            });
        }

        const report = await reportService.getReportById(id);

        if (!report) {
            return res.status(404).json({
                message: 'Khong tim thay bao cao'
            });
        }

        return res.status(200).json({
            message: 'Lay chi tiet bao cao thanh cong',
            data: report
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Loi server',
            error: error.message
        });
    }
};

const processReport = async (req, res) => {
    try {
        const { id } = req.params;

        if (!isValidObjectId(id)) {
            return res.status(400).json({
                message: 'Id khong hop le'
            });
        }

        const processedReport = await reportService.processReportById(id, req.body);

        if (!processedReport) {
            return res.status(404).json({
                message: 'Khong tim thay bao cao'
            });
        }

        return res.status(200).json({
            message: 'Xu ly bao cao thanh cong',
            data: processedReport
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Loi server',
            error: error.message
        });
    }
};

module.exports = {
    getAllReports,
    getReportById,
    processReport
};
