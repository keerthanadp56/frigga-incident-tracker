const express = require('express');
const {
  getIncidents,
  createIncident,
  updateIncident,
  deleteIncident,
} = require('../controllers/incidentController');

const router = express.Router();

router.get('/', getIncidents);
router.post('/', createIncident);
router.patch('/:id', updateIncident);
router.delete('/:id', deleteIncident);

module.exports = router;
