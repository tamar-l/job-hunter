import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { LayoutDashboard, Users, Briefcase, Brain, User } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import Recruiters from './pages/Recruiters';
import Applications from './pages/Applications';
import AIAssistant from './pages/AIAssistant';
import Profile from './pages/Profile';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'דשבורד' },
  { to: '/recruiters', icon: Users, label: 'גייסות' },
  { to: '/applications', icon: Briefcase, label: 'מועמדויות' },
  { to: '/ai', icon: Brain, label: 'עוזר AI' },
  { to: '/profile', icon: User, label: 'פרופיל' },
];

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex">
        {/* Sidebar */}
        <nav className="w-64 bg-white border-l border-gray-200 p-4 flex flex-col gap-2 fixed h-full">
          <h1 className="text-xl font-bold text-primary-600 mb-6 text-center">🎯 Job Hunter</h1>
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive ? 'bg-primary-50 text-primary-700 font-medium' : 'text-gray-600 hover:bg-gray-50'
                }`
              }
            >
              <Icon size={20} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Main content */}
        <main className="flex-1 mr-64 p-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/recruiters" element={<Recruiters />} />
            <Route path="/applications" element={<Applications />} />
            <Route path="/ai" element={<AIAssistant />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </main>
      </div>
      <Toaster position="top-center" />
    </BrowserRouter>
  );
}
