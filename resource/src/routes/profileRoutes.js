const express = require('express');
const profileController = require('../controller/profileController');

const router = express.Router();

router.get('/profile', profileController.getAllProfiles);
router.get('/profile/:id', profileController.getProfileById);
router.put('/profile/:id', profileController.updateProfile);
router.delete('/profile/:id', profileController.deleteProfile);

module.exports = router;
