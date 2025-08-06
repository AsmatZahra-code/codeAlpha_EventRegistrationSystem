const express = require('express');
const router = express.Router();
const eventController = require('../controllers/eventController');
const { requireAuth, requireOrganizer } = require('../middleware/authMiddleware');

router.get('/', eventController.getAllEvents);
router.get('/:id', eventController.getEventDetails);
router.post('/', requireAuth, requireOrganizer, eventController.createEvent);

module.exports = router;
