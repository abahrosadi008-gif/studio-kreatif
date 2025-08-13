# API Contracts (SMP Foto-Video)

Status: v1.1 (Auth/Progress/Quiz live + Projects/Likes added)

A. Scope v1.1
- Email/password auth (JWT) [DONE]
- Progress per modul [DONE]
- Quiz server-side scoring [DONE]
- Tantangan & Galeri (foto via URL):
  • Kirim proyek (require login)
  • List proyek (feed + filter challenge)
  • Like/Unlike proyek (require login)
  • For guests: frontend mock fallback (localStorage)
- AI Tutor: masih mocked di frontend (akan diganti via Emergent Integrations)

B. Collections (MongoDB)
- users: { _id, email, password_hash, name, created_at }
- progress: { _id, user_id, moduleId, completed: { [lessonId]: boolean }, updated_at }
- quiz_results: { _id, user_id, moduleId, answers: { [questionId]: number }, score, submitted_at }
- projects: { _id, user_id, challengeId, title, imageUrl, caption, created_at }
- likes: { _id, user_id, project_id, created_at }
  Indexes: users.email (unique), progress (user_id+moduleId unique), likes (user_id+project_id unique)

C. Auth [unchanged]
- Register: POST /api/auth/register
- Login: POST /api/auth/login
- Me: GET /api/me

D. Progress [unchanged]
- GET /api/progress/{moduleId}
- POST /api/progress/{moduleId}/toggle { lessonId, completed }

E. Quiz [unchanged]
- POST /api/quiz/{moduleId}/submit { answers }

F. Projects/Gallery NEW
- Create Project: POST /api/projects (Bearer)
  req: { challengeId: string, title: string, imageUrl: string, caption?: string }
  res: ProjectOut
- List Projects: GET /api/projects?challengeId=&limit=&offset= (Bearer optional)
  res: { items: ProjectOut[], total: number }
- Like: POST /api/projects/{projectId}/like (Bearer)
  res: { liked: true, likeCount: number }
- Unlike: POST /api/projects/{projectId}/unlike (Bearer)
  res: { liked: false, likeCount: number }

ProjectOut = { id, challengeId, title, imageUrl, caption, authorName, likeCount, liked }

G. Frontend integration plan
- Add ProjectsAPI to lib/api.js [DONE]
- Challenges.jsx: if logged in, submit via POST /api/projects; else keep mock addProject(). List: if logged in, GET /api/projects?challengeId=...; else show local projects per challenge.
- Gallery.jsx: if logged in, feed via GET /api/projects; like/unlike via API; else mock toggleLike().

H. Mocked data in mock.js
- Modules/lessons/quizzes, AI Tutor responses, local progress/chat, challenges list, local projects & likes (fallback).

I. Notes
- All endpoints under /api; backend binds 0.0.0.0:8001; DB via os.environ['MONGO_URL'].