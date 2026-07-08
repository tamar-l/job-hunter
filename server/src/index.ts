import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import recruitersRouter from './routes/recruiters.js';
import applicationsRouter from './routes/applications.js';
import aiRouter from './routes/ai.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());

app.use('/api/recruiters', recruitersRouter);
app.use('/api/applications', applicationsRouter);
app.use('/api/ai', aiRouter);

app.get('/api/health', (_, res) => res.json({ status: 'ok', timestamp: new Date().toISOString() }));

app.listen(PORT, () => {
  console.log(`🚀 Job Hunter API running on http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
});
