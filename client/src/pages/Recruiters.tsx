import { useEffect, useState } from 'react';
import { useStore } from '../store/useStore';
import { Plus, Trash2, Phone, Mail, MapPin, Globe, Star } from 'lucide-react';
import toast from 'react-hot-toast';

const STATUS_OPTIONS = [
  { value: 'new', label: 'חדש', color: 'bg-blue-100 text-blue-700' },
  { value: 'active', label: 'פעיל', color: 'bg-green-100 text-green-700' },
  { value: 'waiting', label: 'ממתין', color: 'bg-yellow-100 text-yellow-700' },
  { value: 'inactive', label: 'לא פעיל', color: 'bg-gray-100 text-gray-700' },
];

export default function Recruiters() {
  const { recruiters, fetchRecruiters, addRecruiter, removeRecruiter } = useStore();
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState('');
  const [form, setForm] = useState({ name: '', company: '', phone: '', email: '', address: '', website: '', status: 'new', notes: '', rating: 0 });

  useEffect(() => { fetchRecruiters(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await addRecruiter(form);
    setForm({ name: '', company: '', phone: '', email: '', address: '', website: '', status: 'new', notes: '', rating: 0 });
    setShowForm(false);
    toast.success('גייסת נוספה בהצלחה!');
  };

  const filtered = recruiters.filter(r =>
    r.name?.toLowerCase().includes(filter.toLowerCase()) ||
    r.company?.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">גייסות כח אדם</h2>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-2">
          <Plus size={18} /> הוסף גייסת
        </button>
      </div>

      {/* Search */}
      <input
        type="text" placeholder="חיפוש לפי שם או חברה..." className="input max-w-md"
        value={filter} onChange={e => setFilter(e.target.value)}
      />

      {/* Add Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="card grid grid-cols-2 gap-4">
          <input className="input" placeholder="שם איש קשר *" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          <input className="input" placeholder="שם חברה *" required value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} />
          <input className="input" placeholder="טלפון" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
          <input className="input" placeholder="אימייל" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          <input className="input" placeholder="כתובת" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
          <input className="input" placeholder="אתר אינטרנט" value={form.website} onChange={e => setForm({ ...form, website: e.target.value })} />
          <select className="input" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
            {STATUS_OPTIONS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">דירוג:</span>
            {[1, 2, 3, 4, 5].map(n => (
              <Star key={n} size={20} className={`cursor-pointer ${n <= form.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                onClick={() => setForm({ ...form, rating: n })} />
            ))}
          </div>
          <textarea className="input col-span-2" placeholder="הערות" rows={2} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
          <div className="col-span-2 flex gap-2">
            <button type="submit" className="btn-primary">שמור</button>
            <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">ביטול</button>
          </div>
        </form>
      )}

      {/* Recruiters Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(r => (
          <div key={r.id} className="card hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-semibold text-lg">{r.company}</h3>
                <p className="text-gray-500 text-sm">{r.name}</p>
              </div>
              <span className={`badge ${STATUS_OPTIONS.find(s => s.value === r.status)?.color}`}>
                {STATUS_OPTIONS.find(s => s.value === r.status)?.label}
              </span>
            </div>
            <div className="space-y-1 text-sm text-gray-600">
              {r.phone && <p className="flex items-center gap-2"><Phone size={14} />{r.phone}</p>}
              {r.email && <p className="flex items-center gap-2"><Mail size={14} />{r.email}</p>}
              {r.address && <p className="flex items-center gap-2"><MapPin size={14} />{r.address}</p>}
              {r.website && <p className="flex items-center gap-2"><Globe size={14} /><a href={r.website} target="_blank" className="text-primary-600 hover:underline">{r.website}</a></p>}
            </div>
            {r.rating > 0 && (
              <div className="flex mt-2">{[...Array(5)].map((_, i) => <Star key={i} size={14} className={i < r.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'} />)}</div>
            )}
            {r.notes && <p className="text-xs text-gray-400 mt-2">{r.notes}</p>}
            <div className="flex justify-between items-center mt-4 pt-3 border-t">
              <span className="text-xs text-gray-400">{r.last_contact ? `קשר אחרון: ${r.last_contact}` : ''}</span>
              <button onClick={() => { removeRecruiter(r.id); toast.success('נמחק'); }} className="text-red-400 hover:text-red-600">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
      {!filtered.length && <p className="text-center text-gray-400 py-8">אין גייסות עדיין. הוסיפי את הראשונה!</p>}
    </div>
  );
}
