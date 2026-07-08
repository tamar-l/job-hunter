import { useEffect, useState } from 'react';
import { getProfile, updateProfile } from '../services/api';
import toast from 'react-hot-toast';

export default function Profile() {
  const [profile, setProfile] = useState<any>({ full_name: '', title: '', skills: [], experience_years: 0, preferences: {} });
  const [skillInput, setSkillInput] = useState('');

  useEffect(() => {
    getProfile().then(p => {
      setProfile({
        ...p,
        skills: typeof p.skills === 'string' ? JSON.parse(p.skills || '[]') : p.skills || [],
        preferences: typeof p.preferences === 'string' ? JSON.parse(p.preferences || '{}') : p.preferences || {}
      });
    });
  }, []);

  const handleSave = async () => {
    await updateProfile(profile);
    toast.success('פרופיל נשמר!');
  };

  const addSkill = () => {
    if (skillInput.trim()) {
      setProfile({ ...profile, skills: [...profile.skills, skillInput.trim()] });
      setSkillInput('');
    }
  };

  const removeSkill = (idx: number) => {
    setProfile({ ...profile, skills: profile.skills.filter((_: any, i: number) => i !== idx) });
  };

  return (
    <div className="max-w-2xl space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">הפרופיל שלי</h2>

      <div className="card space-y-4">
        <div>
          <label className="text-sm font-medium text-gray-600">שם מלא</label>
          <input className="input" value={profile.full_name || ''} onChange={e => setProfile({ ...profile, full_name: e.target.value })} />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-600">תפקיד נוכחי / מבוקש</label>
          <input className="input" value={profile.title || ''} onChange={e => setProfile({ ...profile, title: e.target.value })} />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-600">שנות ניסיון</label>
          <input className="input" type="number" value={profile.experience_years || 0} onChange={e => setProfile({ ...profile, experience_years: parseInt(e.target.value) })} />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-600">כישורים</label>
          <div className="flex gap-2 mb-2">
            <input className="input" placeholder="הוסיפי כישור..." value={skillInput} onChange={e => setSkillInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addSkill())} />
            <button onClick={addSkill} className="btn-secondary">+</button>
          </div>
          <div className="flex flex-wrap gap-2">
            {profile.skills?.map((skill: string, i: number) => (
              <span key={i} className="badge bg-primary-100 text-primary-700 flex items-center gap-1">
                {skill}
                <button onClick={() => removeSkill(i)} className="text-primary-400 hover:text-red-500">×</button>
              </span>
            ))}
          </div>
        </div>

        <button onClick={handleSave} className="btn-primary">💾 שמור פרופיל</button>
      </div>

      <div className="card">
        <h3 className="font-semibold mb-2">💡 טיפ</h3>
        <p className="text-sm text-gray-600">
          העלי את קורות החיים שלך בעמוד "עוזר AI" → "ניתוח קו״ח" כדי שה-AI יוכל לחשב ציוני התאמה למשרות ולייצר מכתבים מותאמים אישית.
        </p>
      </div>

      {/* Salesforce Info */}
      <div className="card border-l-4 border-blue-400">
        <h3 className="font-semibold mb-2">🔗 חיבור Salesforce</h3>
        <p className="text-sm text-gray-600 mb-2">
          הפרויקט מחובר ל-Salesforce כ-CRM. כל גייסת שתוסיפי תסונכרן כ-Account, וכל מועמדות כ-Opportunity.
        </p>
        <p className="text-sm text-gray-500">
          <strong>מה זה Salesforce?</strong> פלטפורמת CRM (Customer Relationship Management) שמנהלת קשרי לקוחות.
          כאן אנחנו משתמשים בה לניהול ה-pipeline של חיפוש העבודה - כל גייסת היא "לקוח" וכל מועמדות היא "הזדמנות עסקית".
        </p>
        <div className="mt-3 text-xs text-gray-400">
          <p>• Account = גייסת כח אדם</p>
          <p>• Opportunity = מועמדות למשרה</p>
          <p>• Stage = סטטוס המועמדות (Prospecting → Closed Won)</p>
        </div>
      </div>
    </div>
  );
}
