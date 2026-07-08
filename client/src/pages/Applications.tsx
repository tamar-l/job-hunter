import { useEffect, useState } from 'react';
import { useStore } from '../store/useStore';
import { Plus, Trash2, ExternalLink } from 'lucide-react';
import toast from 'react-hot-toast';

const STATUSES = [
  { value: 'applied', label: 'הוגש', color: 'border-blue-400' },
  { value: 'screening', label: 'סינון', color: 'border-yellow-400' },
  { value: 'interview', label: 'ראיון', color: 'border-purple-400' },
  { value: 'technical', label: 'טכני', color: 'border-indigo-400' },
  { value: 'offer', label: 'הצעה', color: 'border-green-400' },
  { value: 'accepted', label: 'התקבל', color: 'border-emerald-400' },
  { value: 'rejected', label: 'נדחה', color: 'border-red-400' },
];

export default function Applications() {
  const { applications, recruiters, fetchApplications, fetchRecruiters, addApplication, removeApplication } = useStore();
  const [showForm, setShowForm] = useState(false);
  const [view, setView] = useState<'list' | 'kanban'>('list');
  const [form, setForm] = useState({ recruiter_id: '', job_title: '', company: '', status: 'applied', salary_range: '', location: '', job_url: '', description: '', interview_date: '' });

  useEffect(() => { fetchApplications(); fetchRecruiters(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await addApplication({ ...form, recruiter_id: form.recruiter_id || null });
    setForm({ recruiter_id: '', job_title: '', company: '', status: 'applied', salary_range: '', location: '', job_url: '', description: '', interview_date: '' });
    setShowForm(false);
    toast.success('מועמדות נוספה! ציון AI מחושב...');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">מועמדויות</h2>
        <div className="flex gap-2">
          <button onClick={() => setView(view === 'list' ? 'kanban' : 'list')} className="btn-secondary">
            {view === 'list' ? 'תצוגת קנבן' : 'תצוגת רשימה'}
          </button>
          <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-2">
            <Plus size={18} /> מועמדות חדשה
          </button>
        </div>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="card grid grid-cols-2 gap-4">
          <input className="input" placeholder="תפקיד *" required value={form.job_title} onChange={e => setForm({ ...form, job_title: e.target.value })} />
          <input className="input" placeholder="חברה *" required value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} />
          <select className="input" value={form.recruiter_id} onChange={e => setForm({ ...form, recruiter_id: e.target.value })}>
            <option value="">ללא גייסת</option>
            {recruiters.map(r => <option key={r.id} value={r.id}>{r.company} - {r.name}</option>)}
          </select>
          <select className="input" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
            {STATUSES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
          <input className="input" placeholder="טווח שכר" value={form.salary_range} onChange={e => setForm({ ...form, salary_range: e.target.value })} />
          <input className="input" placeholder="מיקום" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} />
          <input className="input" placeholder="קישור למשרה" value={form.job_url} onChange={e => setForm({ ...form, job_url: e.target.value })} />
          <input className="input" type="date" placeholder="תאריך ראיון" value={form.interview_date} onChange={e => setForm({ ...form, interview_date: e.target.value })} />
          <textarea className="input col-span-2" placeholder="תיאור המשרה (ל-AI matching)" rows={3} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
          <div className="col-span-2 flex gap-2">
            <button type="submit" className="btn-primary">שמור</button>
            <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">ביטול</button>
          </div>
        </form>
      )}

      {view === 'list' ? (
        <div className="card overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-right">
                <th className="p-3">תפקיד</th>
                <th className="p-3">חברה</th>
                <th className="p-3">גייסת</th>
                <th className="p-3">סטטוס</th>
                <th className="p-3">שכר</th>
                <th className="p-3">התאמת AI</th>
                <th className="p-3">תאריך</th>
                <th className="p-3"></th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app: any) => (
                <tr key={app.id} className="border-b hover:bg-gray-50">
                  <td className="p-3 font-medium">{app.job_title}</td>
                  <td className="p-3">{app.company}</td>
                  <td className="p-3 text-gray-500">{app.recruiter_name || '-'}</td>
                  <td className="p-3">
                    <span className={`badge ${getStatusBadge(app.status)}`}>
                      {STATUSES.find(s => s.value === app.status)?.label}
                    </span>
                  </td>
                  <td className="p-3">{app.salary_range || '-'}</td>
                  <td className="p-3">
                    {app.ai_match_score ? <span className={`font-bold ${app.ai_match_score >= 70 ? 'text-green-600' : app.ai_match_score >= 40 ? 'text-yellow-600' : 'text-red-600'}`}>{app.ai_match_score}%</span> : '-'}
                  </td>
                  <td className="p-3 text-gray-400">{app.applied_date}</td>
                  <td className="p-3 flex gap-2">
                    {app.job_url && <a href={app.job_url} target="_blank" className="text-primary-600"><ExternalLink size={16} /></a>}
                    <button onClick={() => { removeApplication(app.id); toast.success('נמחק'); }} className="text-red-400 hover:text-red-600"><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!applications.length && <p className="text-center text-gray-400 py-8">אין מועמדויות עדיין</p>}
        </div>
      ) : (
        /* Kanban View */
        <div className="flex gap-4 overflow-x-auto pb-4">
          {STATUSES.map(status => (
            <div key={status.value} className={`min-w-[250px] bg-gray-50 rounded-lg p-3 border-t-4 ${status.color}`}>
              <h4 className="font-medium text-sm mb-3">{status.label} ({applications.filter((a: any) => a.status === status.value).length})</h4>
              <div className="space-y-2">
                {applications.filter((a: any) => a.status === status.value).map((app: any) => (
                  <div key={app.id} className="bg-white p-3 rounded-lg shadow-sm text-sm">
                    <p className="font-medium">{app.job_title}</p>
                    <p className="text-gray-500">{app.company}</p>
                    {app.ai_match_score && <p className="text-xs text-primary-600 mt-1">התאמה: {app.ai_match_score}%</p>}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function getStatusBadge(status: string) {
  const map: Record<string, string> = {
    applied: 'bg-blue-100 text-blue-700', screening: 'bg-yellow-100 text-yellow-700',
    interview: 'bg-purple-100 text-purple-700', technical: 'bg-indigo-100 text-indigo-700',
    offer: 'bg-green-100 text-green-700', accepted: 'bg-emerald-100 text-emerald-700',
    rejected: 'bg-red-100 text-red-700'
  };
  return map[status] || 'bg-gray-100 text-gray-700';
}
