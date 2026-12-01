const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Application = require('./models/Application');

const STATUSES = Application.STATUSES;
const FIELDS = ['company', 'title', 'location', 'appliedDate', 'status', 'link', 'followUpDate', 'notes'];
const SORTS = { appliedDate: 'appliedDate', company: 'company', followUpDate: 'followUpDate' };

const app = express();
app.use(cors());
app.use(express.json());

let connecting = null;
async function connectDb() {
  if (mongoose.connection.readyState === 1) return;
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is not set');
  if (!connecting) {
    connecting = mongoose.connect(process.env.MONGODB_URI).catch((err) => {
      connecting = null;
      throw err;
    });
  }
  await connecting;
}

app.use('/api', async (req, res, next) => {
  try {
    await connectDb();
    next();
  } catch (err) {
    console.error('Database connection failed:', err.message);
    res.status(503).json({ error: 'Database connection failed' });
  }
});

function pickFields(body) {
  const data = {};
  FIELDS.forEach((field) => {
    if (body[field] !== undefined) data[field] = body[field] === '' && field === 'followUpDate' ? null : body[field];
  });
  return data;
}

function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function checkId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid application id' });
  }
  next();
}

app.get('/api', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status && STATUSES.includes(req.query.status)) filter.status = req.query.status;
    if (req.query.q) {
      const pattern = new RegExp(escapeRegex(String(req.query.q).trim()), 'i');
      filter.$or = [{ company: pattern }, { title: pattern }];
    }
    const sortField = SORTS[req.query.sort] || 'appliedDate';
    const direction = req.query.order === 'asc' ? 1 : -1;
    const applications = await Application.find(filter).sort({ [sortField]: direction });
    res.json(applications);
  } catch (err) {
    next(err);
  }
});

app.get('/api/stats', async (req, res, next) => {
  try {
    const grouped = await Application.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);
    const byStatus = {};
    STATUSES.forEach((status) => (byStatus[status] = 0));
    grouped.forEach((row) => (byStatus[row._id] = row.count));
    const total = Object.values(byStatus).reduce((sum, n) => sum + n, 0);
    const overdue = await Application.countDocuments({
      status: { $in: ['Applied', 'Interview'] },
      followUpDate: { $lt: new Date() }
    });
    res.json({ total, byStatus, overdue });
  } catch (err) {
    next(err);
  }
});

app.get('/api/:id', checkId, async (req, res, next) => {
  try {
    const application = await Application.findById(req.params.id);
    if (!application) return res.status(404).json({ error: 'Application not found' });
    res.json(application);
  } catch (err) {
    next(err);
  }
});

app.post('/api', async (req, res, next) => {
  try {
    const created = await Application.create(pickFields(req.body));
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

app.put('/api/:id', checkId, async (req, res, next) => {
  try {
    const updated = await Application.findByIdAndUpdate(req.params.id, pickFields(req.body), {
      new: true,
      runValidators: true
    });
    if (!updated) return res.status(404).json({ error: 'Application not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

app.patch('/api/:id/status', checkId, async (req, res, next) => {
  try {
    if (!STATUSES.includes(req.body.status)) {
      return res.status(400).json({ error: 'Status must be one of: ' + STATUSES.join(', ') });
    }
    const updated = await Application.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ error: 'Application not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

app.delete('/api/:id', checkId, async (req, res, next) => {
  try {
    const deleted = await Application.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Application not found' });
    res.json({ message: 'Application deleted', id: deleted._id });
  } catch (err) {
    next(err);
  }
});

app.use((err, req, res, next) => {
  if (err.name === 'ValidationError' || err.name === 'CastError') {
    return res.status(400).json({ error: err.message });
  }
  console.error(err);
  res.status(500).json({ error: 'Server error' });
});

module.exports = app;
