# API Contracts (SMP Foto-Video)

Status: Draft for backend implementation v1

A. Scope v1
- Email/password auth (JWT)
- Persist progress per modul (completed lessons)
- Persist quiz submission + score (server-scored)
- AI Tutor: mocked on frontend (will switch to Emergent Integrations later)
- Module/lesson content: still static on frontend for now (no CRUD)

B. Collections (MongoDB)
- users: { _id, email, password_hash, name, created_at }
- progress: { _id, user_id, moduleId, completed: { [lessonId]: boolean }, updated_at }
- quiz_results: { _id, user_id, moduleId, answers: { [questionId]: number }, score, submitted_at }

C. Auth
- Register: POST /api/auth/register
  req: { email: string, password: string, name?: string }
  res: { token: string, user: { id, email, name } }
- Login: POST /api/auth/login
  req: { email: string, password: string }
  res: { token: string, user: { id, email, name } }
- Me: GET /api/me (Bearer)
  res: { id, email, name }

D. Progress
- Get: GET /api/progress/{moduleId} (Bearer)
  res: { moduleId, completed: { [lessonId]: boolean } }
- Toggle/Set: POST /api/progress/{moduleId}/toggle (Bearer)
  req: { lessonId: string, completed: boolean }
  res: { moduleId, completed: { [lessonId]: boolean } }

E. Quiz
- Submit: POST /api/quiz/{moduleId}/submit (Bearer)
  req: { answers: { [questionId: string|number]: number } }
  res: { moduleId, score: number, total: number }
  Notes: server will score using built-in answer key; explanations not returned here (kept on frontend for simplicity v1)

F. Frontend integration plan
- Add AuthContext (token, user, login, logout)
- If logged in:
  • Learn page uses GET/POST progress endpoints instead of localStorage
  • Quiz submit hits quiz endpoint and shows score; explanations still from frontend
- If not logged in: fallback to current localStorage behavior

G. Mock-to-Real Mapping
- mock.js currently mocks: modules content, quiz questions, quiz scoring (client only), AI tutor responses, local progress/chat storage.
- After backend:
  • Progress + quiz results move to backend when logged in
  • Tutor remains mocked until Emergent LLM integration

H. Non-functional
- All endpoints prefixed with /api
- Backend binds 0.0.0.0:8001 (supervisor). Use os.environ.get('MONGO_URL') for DB.