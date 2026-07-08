import { useEffect } from 'react';
import { useStore } from '../store/useStore';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { TrendingUp, Users, Briefcase, Star } from 'lucide-react';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];
const STATUS_LABELS: Record<string, string> = {
  applied: 'הוגש', screening: 'סינון', interview: 'ראיון',
  technical: 'טכני', offer: 'הצעה', accepted: 'התקבל', rejected: 'נדחה'
};

export default function Dashboard() {
  const { dashboardStats, recruiters, fetchDashboard, fetchRecruiters } = useStore();

  useEffect(() => {
    fetchDashboard();
    fetchRecruiters();
  }, []);

  const stats = dashboardStats;
  const pieData = stats?.byStatus?.map((s: any) => ({ name: STATUS_LABELS[s.status] || s.status, value: s.count })) || [];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">דשבורד</h2>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4">
        <StatCard icon={Briefcase} label="סה״כ מועמדויות" value={stats?.total || 0} color="blue" />
        <StatCard icon={Users} label="גייסות פעילות" value={recruiters.length} color="green" />
        <StatCard icon={Star} label="ציון התאמה ממוצע" value={stats?.avgMatchScore ? `${Math.round(stats.avgMatchScore)}%` : '-'} color="yellow" />
        <StatCard icon={TrendingUp} label="ראיונות השבוע" value={stats?.recent?.filter((a: any) => a.status === 'interview').length || 0} color="purple" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-semibold mb-4">סטטוס מועמדויות</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                {pieData.map((_: any, i: number) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 className="font-semibold mb-4">מועמדויות לפי סטטוס</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={pieData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Applications */}
      <div className="card">
        <h3 className="font-semibold mb-4">מועמדויות אחרונות</h3>
        <div className="space-y-3">
          {stats?.recent?.map((app: any) => (
            <div key={app.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <span className="font-medium">{app.job_title}</span>
                <span className="text-gray-500 mr-2">@ {app.company}</span>
              </div>
              <div className="flex items-center gap-3">
                {app.ai_match_score && (
                  <span className="badge bg-blue-100 text-blue-700">{app.ai_match_score}% התאמה</span>
                )}
                <span className={`badge ${getStatusColor(app.status)}`}>
                  {STATUS_LABELS[app.status] || app.status}
                </span>
              </div>
            </div>
          ))}
          {!stats?.recent?.length && <p className="text-gray-400 text-center">אין מועמדויות עדיין</p>}
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color }: any) {
  const colors: Record<string, string> = {
    blue: 'bg-blue-50 text-blue-600', green: 'bg-green-50 text-green-600',
    yellow: 'bg-yellow-50 text-yellow-600', purple: 'bg-purple-50 text-purple-600'
  };
  return (
    <div className="card flex items-center gap-4">
      <div className={`p-3 rounded-lg ${colors[color]}`}><Icon size={24} /></div>
      <div>
        <p className="text-2xl font-bold">{value}</p>
        <p className="text-sm text-gray-500">{label}</p>
      </div>
    </div>
  );
}

function getStatusColor(status: string) {
  const map: Record<string, string> = {
    applied: 'bg-blue-100 text-blue-700', screening: 'bg-yellow-100 text-yellow-700',
    interview: 'bg-purple-100 text-purple-700', technical: 'bg-indigo-100 text-indigo-700',
    offer: 'bg-green-100 text-green-700', accepted: 'bg-emerald-100 text-emerald-700',
    rejected: 'bg-red-100 text-red-700'
  };
  return map[status] || 'bg-gray-100 text-gray-700';
}
