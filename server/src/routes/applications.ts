import { Router } from 'express';
import db from '../models/db.js';
import { syncApplicationToSF } from '../services/salesforce.js';
import { matchJobScore } from '../services/ai.js';

const router = Router();

router.get('/', (_, res) => {
  const apps = db.data.applications.map(a => {
    const recruiter = db.data.recruiters.find(r => r.id === a.recruiter_id);
    return { ...a, recruiter_name: recruiter?.name, recruiter_company: recruiter?.company };
  }).sort((a, b) => b.id - a.id);
  res.json(apps);
});

router.post('/', async (req, res) => {
  const { recruiter_id, job_title, company, status, salary_range, location, job_url, description, interview_date } = req.body;

  let ai_match_score: number | undefined;
  if (db.data.profile.resume_text && description) {
    try { ai_match_score = await matchJobScore(db.data.profile, description); } catch {}
  }

  const app = {
    id: db.data.nextApplicationId++,
    recruiter_id: recruiter_id ? +recruiter_id : undefined,
    job_title, company, status: status || 'applied',
    salary_range, location, job_url, description, interview_date,
    ai_match_score, applied_date: new Date().toISOString().split('T')[0],
    created_at: new Date().toISOString()
  };
  db.data.applications.push(app);
  await db.write();
  syncApplicationToSF(app);
  res.status(201).json(app);
});

router.put('/:id', async (req, res) => {
  const idx = db.data.applications.findIndex(a => a.id === +req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  Object.assign(db.data.applications[idx], req.body);
  await db.write();
  res.json(db.data.applications[idx]);
});

router.delete('/:id', async (req, res) => {
  db.data.applications = db.data.applications.filter(a => a.id !== +req.params.id);
  await db.write();
  res.status(204).send();
});

// Dashboard stats
router.get('/stats/dashboard', (_, res) => {
  const apps = db.data.applications;
  const byStatus = Object.entries(
    apps.reduce((acc: any, a) => { acc[a.status] = (acc[a.status] || 0) + 1; return acc; }, {})
  ).map(([status, count]) => ({ status, count }));

  const scores = apps.filter(a => a.ai_match_score).map(a => a.ai_match_score!);
  const avgMatchScore = scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : null;

  res.json({
    total: apps.length,
    byStatus,
    recent: apps.slice(-5).reverse(),
    avgMatchScore
  });
});

export default router;
