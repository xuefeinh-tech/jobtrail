require('dotenv').config();
const mongoose = require('mongoose');
const Application = require('./models/Application');

const applications = [
  { company: 'Northwind Systems', title: 'Embedded Software Engineer', location: 'Boston, MA', appliedDate: '2026-11-03', status: 'Interview', link: 'https://example.com/jobs/northwind-embedded', followUpDate: '2026-11-25', notes: 'Phone screen done. Technical round next, review RTOS basics.' },
  { company: 'Bluefin Robotics', title: 'Firmware Engineer', location: 'Hartford, CT', appliedDate: '2026-11-05', status: 'Applied', link: 'https://example.com/jobs/bluefin-firmware', followUpDate: '2026-12-05', notes: 'Referred by an alumni contact.' },
  { company: 'Harborview Labs', title: 'Software Engineer I', location: 'New Haven, CT', appliedDate: '2026-10-28', status: 'Offer', link: 'https://example.com/jobs/harborview-swe', followUpDate: '2026-12-02', notes: 'Offer received. Reply deadline is next week.' },
  { company: 'Cobalt Audio', title: 'Bluetooth Firmware Engineer', location: 'Remote', appliedDate: '2026-10-20', status: 'Rejected', link: 'https://example.com/jobs/cobalt-bluetooth', followUpDate: null, notes: 'Rejected after the first interview.' },
  { company: 'Lumen Grid', title: 'Backend Developer', location: 'New York, NY', appliedDate: '2026-11-10', status: 'Applied', link: 'https://example.com/jobs/lumen-backend', followUpDate: '2026-11-24', notes: 'Follow up with the recruiter by email.' },
  { company: 'Pinecrest Analytics', title: 'Data Engineer Intern', location: 'Stamford, CT', appliedDate: '2026-11-12', status: 'Interview', link: 'https://example.com/jobs/pinecrest-data', followUpDate: '2026-12-08', notes: 'Interview scheduled. Practice SQL questions.' },
  { company: 'Ardent Devices', title: 'Embedded C++ Developer', location: 'Providence, RI', appliedDate: '2026-11-15', status: 'Applied', link: 'https://example.com/jobs/ardent-cpp', followUpDate: '2026-12-10', notes: 'Tailored resume for BLE experience.' },
  { company: 'Meridian Cloud', title: 'Full-Stack Developer', location: 'Remote', appliedDate: '2026-11-01', status: 'Rejected', link: 'https://example.com/jobs/meridian-fullstack', followUpDate: null, notes: 'Automated rejection email.' },
  { company: 'Summit Medical Tech', title: 'Test Automation Engineer', location: 'Waltham, MA', appliedDate: '2026-11-18', status: 'Applied', link: 'https://example.com/jobs/summit-test', followUpDate: '2026-11-28', notes: 'Waiting for a reply from HR.' },
  { company: 'Tidewater Software', title: 'Junior Web Developer', location: 'Norwalk, CT', appliedDate: '2026-11-20', status: 'Interview', link: 'https://example.com/jobs/tidewater-web', followUpDate: '2026-12-12', notes: 'Second interview with the engineering manager.' }
];

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);
  await Application.deleteMany({});
  const inserted = await Application.insertMany(applications);
  console.log('Inserted ' + inserted.length + ' applications');
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
