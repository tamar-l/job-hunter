import { JSONFilePreset } from 'lowdb/node';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, '../../db.json');

export interface Recruiter {
  id: number; name: string; company: string; phone?: string; email?: string;
  address?: string; website?: string; status: string; notes?: string;
  rating: number; last_contact?: string; sf_id?: string; created_at: string;
}

export interface Application {
  id: number; recruiter_id?: number; job_title: string; company: string;
  status: string; salary_range?: string; location?: string; job_url?: string;
  description?: string; applied_date: string; interview_date?: string;
  ai_match_score?: number; notes?: string; sf_id?: string; created_at: string;
}

export interface Profile {
  full_name: string; title: string; skills: string[];
  experience_years: number; resume_text?: string; preferences: any;
}

interface DbSchema {
  recruiters: Recruiter[];
  applications: Application[];
  profile: Profile;
  nextRecruiterId: number;
  nextApplicationId: number;
}

const defaultData: DbSchema = {
  recruiters: [],
  applications: [],
  profile: { full_name: '', title: '', skills: [], experience_years: 0, preferences: {} },
  nextRecruiterId: 1,
  nextApplicationId: 1
};

const db = await JSONFilePreset<DbSchema>(dbPath, defaultData);

export default db;
