const mongoose = require('mongoose');
const Incident = require('../models/Incident');

function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

async function getIncidents(req, res, next) {
  try {
    const filter = {};
    if (req.query.status && req.query.status !== 'ALL') {
      filter.status = req.query.status;
    }
    if (req.query.severity && req.query.severity !== 'ALL') {
      filter.severity = req.query.severity;
    }
    if (req.query.q && req.query.q.trim()) {
      const escaped = req.query.q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escaped, 'i');
      filter.$or = [{ title: regex }, { service: regex }, { description: regex }];
    }

    const incidents = await Incident.find(filter).sort({ createdAt: -1 });
    res.json({ data: incidents });
  } catch (err) {
    next(err);
  }
}

async function createIncident(req, res, next) {
  try {
    const { title, service, severity, status, description } = req.body;
    const incident = await Incident.create({
      title,
      service,
      severity,
      status,
      description,
    });
    res.status(201).json({ data: incident });
  } catch (err) {
    next(err);
  }
}

async function updateIncident(req, res, next) {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ message: 'Invalid incident ID format' });
    }

    const allowedFields = ['title', 'service', 'severity', 'status', 'description'];
    const updates = {};
    for (const key of allowedFields) {
      if (req.body[key] !== undefined) {
        updates[key] = req.body[key];
      }
    }

    const incident = await Incident.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!incident) {
      return res.status(404).json({ message: 'Incident not found' });
    }

    res.json({ data: incident });
  } catch (err) {
    next(err);
  }
}

async function deleteIncident(req, res, next) {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ message: 'Invalid incident ID format' });
    }

    const deleted = await Incident.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Incident not found' });
    }

    res.json({ message: 'Incident deleted', id: deleted._id });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getIncidents,
  createIncident,
  updateIncident,
  deleteIncident,
};
