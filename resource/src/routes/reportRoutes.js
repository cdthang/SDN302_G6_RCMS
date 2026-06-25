const express = require('express');
const reportController = require('../controller/reportController');

const router = express.Router();

router.get('/reports', reportController.getAllReports);
router.get('/reports/:id', reportController.getReportById);
router.patch('/reports/:id/process', reportController.processReport);

module.exports = router;
