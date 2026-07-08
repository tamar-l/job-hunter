import { Router } from 'express';
import multer from 'multer';
import db from '../models/db.js';
import { analyzeResume, generateCoverLetter, prepareInterview, suggestImprovements } from '../services/ai.js';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post('/analyze-resume', upload.single('resume'), async (req, res) => {
  try {
    let text = req.body.text;
    if (req.file) {
      // For PDF parsing - dynamic import
      const pdf = (await import('pdf-parse')).default;
      const pdfData = await pdf(req.file.buffer);
      text = pdfData.text;
    }
    if (!text) return res.status(400).json({ error: 'No resume text provided' });

    db.data.profile.resume_text = text;
    const analysis = await analyzeResume(text);
    if (analysis.skills) db.data.profile.skills = analysis.skills;
    await db.write();
    res.json(analysis);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/cover-letter', async (req, res) => {
  try {
    const letter = await generateCoverLetter(db.data.profile, req.body.jobDescription);
    res.json({ coverLetter: letter });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/interview-prep', async (req, res) => {
  try {
    const { jobTitle, company, jobDescription } = req.body;
    const prep = await prepareInterview(jobTitle, company, jobDescription);
    res.json(prep);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/improve-resume', async (req, res) => {
  try {
    const suggestions = await suggestImprovements(db.data.profile.resume_text || '', req.body.targetRole);
    res.json(suggestions);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/profile', (_, res) => res.json(db.data.profile));

router.put('/profile', async (req, res) => {
  const { full_name, title, skills, experience_years, preferences } = req.body;
  Object.assign(db.data.profile, { full_name, title, skills, experience_years, preferences });
  await db.write();
  res.json(db.data.profile);
});

export default router;
