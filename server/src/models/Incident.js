const mongoose = require('mongoose');

const incidentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [140, 'Title must be 140 characters or fewer'],
    },
    service: {
      type: String,
      required: [true, 'Service name is required'],
      trim: true,
      maxlength: [80, 'Service name must be 80 characters or fewer'],
    },
    severity: {
      type: String,
      enum: {
        values: ['SEV1', 'SEV2', 'SEV3', 'SEV4'],
        message: 'Severity must be SEV1, SEV2, SEV3, or SEV4',
      },
      default: 'SEV3',
    },
    status: {
      type: String,
      enum: {
        values: ['Investigating', 'Identified', 'Resolved'],
        message: 'Status must be Investigating, Identified, or Resolved',
      },
      default: 'Investigating',
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, 'Description must be 1000 characters or fewer'],
      default: '',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Incident', incidentSchema);
