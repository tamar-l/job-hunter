import { useState } from 'react';
import { analyzeResume, generateCoverLetter, getInterviewPrep, improveResume } from '../services/api';
import { Brain, FileText, Sparkles, MessageSquare, Upload } from 'lucide-react';
import toast from 'react-hot-toast';

type Tab = 'resume' | 'cover' | 'interview' | 'improve';

export default function AIAssistant() {
  const [tab, setTab] = useState<Tab>('resume');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  // Resume analysis
  const [resumeText, setResumeText] = useState('');
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  // Cover letter
  const [jobDesc, setJobDesc] = useState('');

  // Interview prep
  const [interviewJob, setInterviewJob] = useState('');
  const [interviewCompany, setInterviewCompany] = useState('');

  // Improve
  const [targetRole, setTargetRole] = useState('');

  const handleAnalyzeResume = async () => {
    setLoading(true);
    try {
      const formData = new FormData();
      if (resumeFile) formData.append('resume', resumeFile);
      else formData.append('text', resumeText);
      const res = await analyzeResume(formData);
      setResult(res);
      toast.success('ניתוח הושלם!');
    } catch { toast.error('שגיאה - בדקי שה-API Key מוגדר'); }
    setLoading(false);
  };

  const handleCoverLetter = async () => {
    setLoading(true);
    try {
      const res = await generateCoverLetter(jobDesc);
      setResult(res);
      toast.success('מכתב נוצר!');
    } catch { toast.error('שגיאה'); }
    setLoading(false);
  };

  const handleInterviewPrep = async () => {
    setLoading(true);
    try {
      const res = await getInterviewPrep(interviewJob, interviewCompany);
      setResult(res);
      toast.success('הכנה מוכנה!');
    } catch { toast.error('שגיאה'); }
    setLoading(false);
  };

  const handleImprove = async () => {
    setLoading(true);
    try {
      const res = await improveResume(targetRole);
      setResult(res);
      toast.success('הצעות מוכנות!');
    } catch { toast.error('שגיאה - העלי קורות חיים קודם'); }
    setLoading(false);
  };

  const tabs = [
    { id: 'resume' as Tab, icon: FileText, label: 'ניתוח קו״ח' },
    { id: 'cover' as Tab, icon: Sparkles, label: 'מכתב מקדים' },
    { id: 'interview' as Tab, icon: MessageSquare, label: 'הכנה לראיון' },
    { id: 'improve' as Tab, icon: Brain, label: 'שיפור קו״ח' },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">🤖 עוזר AI</h2>

      {/* Tabs */}
      <div className="flex gap-2 border-b pb-2">
        {tabs.map(t => (
          <button key={t.id} onClick={() => { setTab(t.id); setResult(null); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-t-lg transition-colors ${tab === t.id ? 'bg-primary-50 text-primary-700 border-b-2 border-primary-600' : 'text-gray-500 hover:text-gray-700'}`}>
            <t.icon size={18} />{t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Input Panel */}
        <div className="card">
          {tab === 'resume' && (
            <div className="space-y-4">
              <h3 className="font-semibold">העלאת קורות חיים לניתוח</h3>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <Upload size={32} className="mx-auto text-gray-400 mb-2" />
                <input type="file" accept=".pdf" onChange={e => setResumeFile(e.target.files?.[0] || null)} className="text-sm" />
              </div>
              <p className="text-center text-gray-400">או</p>
              <textarea className="input" rows={8} placeholder="הדביקי את טקסט קורות החיים כאן..." value={resumeText} onChange={e => setResumeText(e.target.value)} />
              <button onClick={handleAnalyzeResume} disabled={loading || (!resumeText && !resumeFile)} className="btn-primary w-full">
                {loading ? '⏳ מנתח...' : '🔍 נתח קורות חיים'}
              </button>
            </div>
          )}

          {tab === 'cover' && (
            <div className="space-y-4">
              <h3 className="font-semibold">יצירת מכתב מקדים</h3>
              <p className="text-sm text-gray-500">הדביקי את תיאור המשרה וה-AI ייצור מכתב מותאם אישית</p>
              <textarea className="input" rows={10} placeholder="תיאור המשרה..." value={jobDesc} onChange={e => setJobDesc(e.target.value)} />
              <button onClick={handleCoverLetter} disabled={loading || !jobDesc} className="btn-primary w-full">
                {loading ? '⏳ כותב...' : '✨ צור מכתב מקדים'}
              </button>
            </div>
          )}

          {tab === 'interview' && (
            <div className="space-y-4">
              <h3 className="font-semibold">הכנה לראיון עבודה</h3>
              <input className="input" placeholder="תפקיד" value={interviewJob} onChange={e => setInterviewJob(e.target.value)} />
              <input className="input" placeholder="חברה" value={interviewCompany} onChange={e => setInterviewCompany(e.target.value)} />
              <button onClick={handleInterviewPrep} disabled={loading || !interviewJob || !interviewCompany} className="btn-primary w-full">
                {loading ? '⏳ מכין...' : '🎯 הכן אותי לראיון'}
              </button>
            </div>
          )}

          {tab === 'improve' && (
            <div className="space-y-4">
              <h3 className="font-semibold">שיפור קורות חיים</h3>
              <p className="text-sm text-gray-500">קודם העלי קו״ח בטאב ניתוח, ואז בחרי תפקיד יעד</p>
              <input className="input" placeholder="תפקיד יעד (למשל: Full Stack Developer)" value={targetRole} onChange={e => setTargetRole(e.target.value)} />
              <button onClick={handleImprove} disabled={loading || !targetRole} className="btn-primary w-full">
                {loading ? '⏳ מנתח...' : '💡 הצע שיפורים'}
              </button>
            </div>
          )}
        </div>

        {/* Results Panel */}
        <div className="card overflow-y-auto max-h-[600px]">
          <h3 className="font-semibold mb-4">תוצאות</h3>
          {!result && <p className="text-gray-400 text-center py-12">התוצאות יופיעו כאן</p>}

          {result && tab === 'resume' && (
            <div className="space-y-4">
              <div><h4 className="font-medium text-sm text-gray-500">סיכום</h4><p>{result.summary}</p></div>
              <div><h4 className="font-medium text-sm text-gray-500">חוזקות</h4><ul className="list-disc pr-4">{result.strengths?.map((s: string, i: number) => <li key={i}>{s}</li>)}</ul></div>
              <div><h4 className="font-medium text-sm text-gray-500">נקודות לשיפור</h4><ul className="list-disc pr-4">{result.weaknesses?.map((s: string, i: number) => <li key={i}>{s}</li>)}</ul></div>
              <div><h4 className="font-medium text-sm text-gray-500">כישורים שזוהו</h4><div className="flex flex-wrap gap-1">{result.skills?.map((s: string, i: number) => <span key={i} className="badge bg-primary-100 text-primary-700">{s}</span>)}</div></div>
              <div><h4 className="font-medium text-sm text-gray-500">תפקידים מומלצים</h4><ul className="list-disc pr-4">{result.suggestedRoles?.map((s: string, i: number) => <li key={i}>{s}</li>)}</ul></div>
              <div><h4 className="font-medium text-sm text-gray-500">טיפים</h4><ul className="list-disc pr-4">{result.improvementTips?.map((s: string, i: number) => <li key={i}>{s}</li>)}</ul></div>
            </div>
          )}

          {result && tab === 'cover' && (
            <div className="whitespace-pre-wrap text-sm leading-relaxed">{result.coverLetter}</div>
          )}

          {result && tab === 'interview' && (
            <div className="space-y-4">
              <div><h4 className="font-medium text-sm text-gray-500">שאלות נפוצות</h4><ul className="list-decimal pr-4 space-y-1">{result.commonQuestions?.map((q: string, i: number) => <li key={i}>{q}</li>)}</ul></div>
              <div><h4 className="font-medium text-sm text-gray-500">שאלות טכניות</h4><ul className="list-decimal pr-4 space-y-1">{result.technicalQuestions?.map((q: string, i: number) => <li key={i}>{q}</li>)}</ul></div>
              <div><h4 className="font-medium text-sm text-gray-500">טיפים לחברה</h4><ul className="list-disc pr-4">{result.tipsForCompany?.map((t: string, i: number) => <li key={i}>{t}</li>)}</ul></div>
              <div><h4 className="font-medium text-sm text-gray-500">מה לשאול אותם</h4><ul className="list-disc pr-4">{result.whatToAsk?.map((q: string, i: number) => <li key={i}>{q}</li>)}</ul></div>
            </div>
          )}

          {result && tab === 'improve' && (
            <div className="space-y-4">
              <div><h4 className="font-medium text-sm text-gray-500">הצעות שיפור</h4><ul className="list-disc pr-4">{result.suggestions?.map((s: string, i: number) => <li key={i}>{s}</li>)}</ul></div>
              <div><h4 className="font-medium text-sm text-gray-500">מילות מפתח חסרות</h4><div className="flex flex-wrap gap-1">{result.missingKeywords?.map((k: string, i: number) => <span key={i} className="badge bg-red-100 text-red-700">{k}</span>)}</div></div>
              {result.rewrittenSummary && <div><h4 className="font-medium text-sm text-gray-500">סיכום משופר</h4><p className="bg-green-50 p-3 rounded-lg">{result.rewrittenSummary}</p></div>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
