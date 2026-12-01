const mongoose = require('mongoose');

const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];

const applicationSchema = new mongoose.Schema(
  {
    company: { type: String, required: true, trim: true, maxlength: 100 },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    location: { type: String, trim: true, default: '' },
    appliedDate: { type: Date, required: true },
    status: { type: String, enum: STATUSES, default: 'Applied' },
    link: { type: String, trim: true, default: '' },
    followUpDate: { type: Date, default: null },
    notes: { type: String, trim: true, default: '', maxlength: 1000 }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Application', applicationSchema);
module.exports.STATUSES = STATUSES;
