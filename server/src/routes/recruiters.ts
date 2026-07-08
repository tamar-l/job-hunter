import { Router } from 'express';
import db from '../models/db.js';
import { syncRecruiterToSF } from '../services/salesforce.js';

const router = Router();

router.get('/', (_, res) => {
  res.json(db.data.recruiters.sort((a, b) => b.id - a.id));
});

router.get('/:id', (req, res) => {
  const recruiter = db.data.recruiters.find(r => r.id === +req.params.id);
  if (!recruiter) return res.status(404).json({ error: 'Not found' });
  const applications = db.data.applications.filter(a => a.recruiter_id === recruiter.id);
  res.json({ ...recruiter, applications });
});

router.post('/', async (req, res) => {
  const { name, company, phone, email, address, website, status, notes, rating } = req.body;
  const recruiter = {
    id: db.data.nextRecruiterId++,
    name, company, phone, email, address, website,
    status: status || 'new', notes, rating: rating || 0,
    created_at: new Date().toISOString()
  };
  db.data.recruiters.push(recruiter);
  await db.write();
  syncRecruiterToSF(recruiter);
  res.status(201).json(recruiter);
});

router.put('/:id', async (req, res) => {
  const idx = db.data.recruiters.findIndex(r => r.id === +req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  const { name, company, phone, email, address, website, status, notes, rating } = req.body;
  Object.assign(db.data.recruiters[idx], { name, company, phone, email, address, website, status, notes, rating, last_contact: new Date().toISOString() });
  await db.write();
  res.json(db.data.recruiters[idx]);
});

router.delete('/:id', async (req, res) => {
  db.data.recruiters = db.data.recruiters.filter(r => r.id !== +req.params.id);
  await db.write();
  res.status(204).send();
});

export default router;
