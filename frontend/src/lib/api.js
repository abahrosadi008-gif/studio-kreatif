import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL; // do not hardcode
const api = axios.create({ baseURL: `${BACKEND_URL}/api` });

// Attach token automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("auth_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401 globally
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err?.response?.status === 401) {
      // Soft sign-out
      localStorage.removeItem("auth_token");
      localStorage.removeItem("auth_user");
    }
    return Promise.reject(err);
  }
);

export const AuthAPI = {
  async register({ email, password, name }) {
    const { data } = await api.post("/auth/register", { email, password, name });
    return data;
  },
  async login({ email, password }) {
    const { data } = await api.post("/auth/login", { email, password });
    return data;
  },
  async me() {
    const { data } = await api.get("/me");
    return data;
  },
};

export const ProgressAPI = {
  async get(moduleId) {
    const { data } = await api.get(`/progress/${moduleId}`);
    return data; // { moduleId, completed }
  },
  async toggle(moduleId, lessonId, completed) {
    const { data } = await api.post(`/progress/${moduleId}/toggle`, { lessonId, completed });
    return data;
  },
};

export const QuizAPI = {
  async submit(moduleId, answers) {
    const { data } = await api.post(`/quiz/${moduleId}/submit`, { answers });
    return data; // { moduleId, score, total }
  },
};

export default api;