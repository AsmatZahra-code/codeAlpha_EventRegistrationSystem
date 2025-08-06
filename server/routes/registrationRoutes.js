const express = require('express');
const router = express.Router();
const registrationController = require('../controllers/registrationController');
const { requireAuth } = require('../middleware/authMiddleware');

router.post('/:eventId', requireAuth, registrationController.registerEvent);
router.get('/my', requireAuth, registrationController.getMyRegistrations);
router.delete('/:registrationId', requireAuth, registrationController.cancelRegistration);

module.exports = router;
