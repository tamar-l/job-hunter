import { create } from 'zustand';
import * as api from '../services/api';

interface AppState {
  recruiters: any[];
  applications: any[];
  dashboardStats: any;
  loading: boolean;
  fetchRecruiters: () => Promise<void>;
  fetchApplications: () => Promise<void>;
  fetchDashboard: () => Promise<void>;
  addRecruiter: (data: any) => Promise<void>;
  addApplication: (data: any) => Promise<void>;
  removeRecruiter: (id: number) => Promise<void>;
  removeApplication: (id: number) => Promise<void>;
}

export const useStore = create<AppState>((set, get) => ({
  recruiters: [],
  applications: [],
  dashboardStats: null,
  loading: false,

  fetchRecruiters: async () => {
    set({ loading: true });
    const recruiters = await api.getRecruiters();
    set({ recruiters, loading: false });
  },

  fetchApplications: async () => {
    set({ loading: true });
    const applications = await api.getApplications();
    set({ applications, loading: false });
  },

  fetchDashboard: async () => {
    const dashboardStats = await api.getDashboardStats();
    set({ dashboardStats });
  },

  addRecruiter: async (data) => {
    await api.createRecruiter(data);
    get().fetchRecruiters();
  },

  addApplication: async (data) => {
    await api.createApplication(data);
    get().fetchApplications();
    get().fetchDashboard();
  },

  removeRecruiter: async (id) => {
    await api.deleteRecruiter(id);
    get().fetchRecruiters();
  },

  removeApplication: async (id) => {
    await api.deleteApplication(id);
    get().fetchApplications();
    get().fetchDashboard();
  }
}));
