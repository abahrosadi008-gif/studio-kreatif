from fastapi import FastAPI, APIRouter, Depends, HTTPException, Header, Query
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr, AnyUrl
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime, timedelta
from jose import jwt, JWTError
from passlib.context import CryptContext
from bson import ObjectId

from modules_data import QUIZ_KEYS

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Auth config
JWT_SECRET = os.environ.get('JWT_SECRET', 'dev-secret-change')
JWT_ALG = 'HS256'
ACCESS_EXPIRE_MINUTES = 60 * 24 * 7
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# --------- Models ---------
class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class StatusCheckCreate(BaseModel):
    client_name: str

class UserOut(BaseModel):
    id: str
    email: EmailStr
    name: Optional[str] = None

class RegisterInput(BaseModel):
    email: EmailStr
    password: str
    name: Optional[str] = None

class LoginInput(BaseModel):
    email: EmailStr
    password: str

class TokenResponse(BaseModel):
    token: str
    user: UserOut

class ProgressDoc(BaseModel):
    moduleId: str
    completed: Dict[str, bool] = {}

class ProgressToggleInput(BaseModel):
    lessonId: str
    completed: bool

class QuizSubmitInput(BaseModel):
    answers: Dict[str, int]

class QuizSubmitResponse(BaseModel):
    moduleId: str
    score: int
    total: int

# Projects
class ProjectCreate(BaseModel):
    challengeId: str
    title: str
    imageUrl: AnyUrl
    caption: Optional[str] = None

class ProjectOut(BaseModel):
    id: str
    challengeId: str
    title: str
    imageUrl: AnyUrl
    caption: Optional[str] = None
    authorName: Optional[str] = None
    likeCount: int = 0
    liked: bool = False

class ProjectsListResponse(BaseModel):
    items: List[ProjectOut]
    total: int


# --------- Helpers ---------
async def ensure_indexes():
    try:
        await db.users.create_index("email", unique=True)
        await db.progress.create_index([("user_id", 1), ("moduleId", 1)], unique=True)
        await db.quiz_results.create_index([("user_id", 1), ("moduleId", 1), ("submitted_at", -1)])
        await db.projects.create_index([("created_at", -1)])
        await db.likes.create_index([("user_id", 1), ("project_id", 1)], unique=True)
    except Exception as e:
        logger.warning(f"Index creation warning: {e}")


def hash_password(p: str) -> str:
    return pwd_context.hash(p)


def verify_password(p: str, hashed: str) -> bool:
    return pwd_context.verify(p, hashed)


def create_access_token(data: dict, expires_delta: Optional[timedelta] = None) -> str:
    to_encode = data.copy()
    expire = datetime.utcnow() + (expires_delta or timedelta(minutes=ACCESS_EXPIRE_MINUTES))
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, JWT_SECRET, algorithm=JWT_ALG)


async def get_current_user(authorization: Optional[str] = Header(None)) -> Dict[str, Any]:
    if not authorization or not authorization.lower().startswith("bearer "):
        raise HTTPException(status_code=401, detail="Not authenticated")
    token = authorization.split(" ", 1)[1].strip()
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALG])
        user_id: str = payload.get("sub")
        if user_id is None:
            raise HTTPException(status_code=401, detail="Invalid token")
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")

    user = await db.users.find_one({"_id": ObjectId(user_id)})
    if not user:
        raise HTTPException(status_code=401, detail="User not found")
    return user


# --------- Routes ---------
@api_router.get("/")
async def root():
    return {"message": "Hello World"}


# Status demo
@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.dict()
    status_obj = StatusCheck(**status_dict)
    _ = await db.status_checks.insert_one(status_obj.dict())
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find().to_list(1000)
    return [StatusCheck(**status_check) for status_check in status_checks]


# ---- Auth ----
@api_router.post("/auth/register", response_model=TokenResponse)
async def register(input: RegisterInput):
    exist = await db.users.find_one({"email": input.email.lower()})
    if exist:
        raise HTTPException(status_code=400, detail="Email sudah terdaftar")
    doc = {
        "email": input.email.lower(),
        "password_hash": hash_password(input.password),
        "name": input.name,
        "created_at": datetime.utcnow(),
    }
    res = await db.users.insert_one(doc)
    token = create_access_token({"sub": str(res.inserted_id)})
    return TokenResponse(token=token, user=UserOut(id=str(res.inserted_id), email=doc["email"], name=doc.get("name")))


@api_router.post("/auth/login", response_model=TokenResponse)
async def login(input: LoginInput):
    user = await db.users.find_one({"email": input.email.lower()})
    if not user or not verify_password(input.password, user.get("password_hash", "")):
        raise HTTPException(status_code=401, detail="Email atau password salah")
    token = create_access_token({"sub": str(user["_id"])})
    return TokenResponse(token=token, user=UserOut(id=str(user["_id"]), email=user["email"], name=user.get("name")))


@api_router.get("/me", response_model=UserOut)
async def me(user=Depends(get_current_user)):
    return UserOut(id=str(user["_id"]), email=user["email"], name=user.get("name"))


# ---- Progress ----
@api_router.get("/progress/{moduleId}", response_model=ProgressDoc)
async def get_progress(moduleId: str, user=Depends(get_current_user)):
    doc = await db.progress.find_one({"user_id": str(user["_id"]), "moduleId": moduleId})
    if not doc:
        return ProgressDoc(moduleId=moduleId, completed={})
    return ProgressDoc(moduleId=moduleId, completed=doc.get("completed", {}))


@api_router.post("/progress/{moduleId}/toggle", response_model=ProgressDoc)
async def toggle_progress(moduleId: str, input: ProgressToggleInput, user=Depends(get_current_user)):
    q = {"user_id": str(user["_id"]), "moduleId": moduleId}
    doc = await db.progress.find_one(q)
    completed = doc.get("completed", {}) if doc else {}
    completed[input.lessonId] = input.completed
    update = {"$set": {"completed": completed, "updated_at": datetime.utcnow(), **q}}
    await db.progress.update_one(q, update, upsert=True)
    return ProgressDoc(moduleId=moduleId, completed=completed)


# ---- Quiz ----
@api_router.post("/quiz/{moduleId}/submit", response_model=QuizSubmitResponse)
async def submit_quiz(moduleId: str, input: QuizSubmitInput, user=Depends(get_current_user)):
    key = QUIZ_KEYS.get(moduleId)
    if not key:
        raise HTTPException(status_code=404, detail="Module not found")
    total = len(key)
    score = 0
    for idx, correct in enumerate(key, start=1):
        ans = input.answers.get(str(idx))
        if ans is None:
            ans = input.answers.get(idx)  # type: ignore
        if ans == correct:
            score += 1
    await db.quiz_results.insert_one({
        "user_id": str(user["_id"]),
        "moduleId": moduleId,
        "answers": input.answers,
        "score": score,
        "submitted_at": datetime.utcnow(),
    })
    return QuizSubmitResponse(moduleId=moduleId, score=score, total=total)


# ---- Projects & Likes ----
async def serialize_project(doc: Dict[str, Any], user: Optional[Dict[str, Any]] = None) -> ProjectOut:
    like_count = await db.likes.count_documents({"project_id": doc["_id"]})
    liked = False
    if user:
        liked = await db.likes.find_one({"project_id": doc["_id"], "user_id": str(user["_id"])}) is not None
    return ProjectOut(
        id=str(doc["_id"]),
        challengeId=doc.get("challengeId"),
        title=doc.get("title"),
        imageUrl=doc.get("imageUrl"),
        caption=doc.get("caption"),
        authorName=doc.get("authorName"),
        likeCount=like_count,
        liked=liked,
    )

@api_router.post("/projects", response_model=ProjectOut)
async def create_project(input: ProjectCreate, user=Depends(get_current_user)):
    author = user.get("name") or user.get("email")
    doc = {
        "user_id": str(user["_id"]),
        "challengeId": input.challengeId,
        "title": input.title,
        "imageUrl": str(input.imageUrl),
        "caption": input.caption,
        "authorName": author,
        "created_at": datetime.utcnow(),
    }
    res = await db.projects.insert_one(doc)
    saved = await db.projects.find_one({"_id": res.inserted_id})
    return await serialize_project(saved, user)  # type: ignore

@api_router.get("/projects", response_model=ProjectsListResponse)
async def list_projects(challengeId: Optional[str] = None, limit: int = Query(20, ge=1, le=50), offset: int = Query(0, ge=0), authorization: Optional[str] = Header(None)):
    # get current user if token present, but don't enforce
    user = None
    if authorization and authorization.lower().startswith("bearer "):
        try:
            payload = jwt.decode(authorization.split(" ", 1)[1].strip(), JWT_SECRET, algorithms=[JWT_ALG])
            uid = payload.get("sub")
            if uid:
                user = await db.users.find_one({"_id": ObjectId(uid)})
        except Exception:
            user = None

    q: Dict[str, Any] = {}
    if challengeId:
        q["challengeId"] = challengeId
    cursor = db.projects.find(q).sort("created_at", -1).skip(offset).limit(limit)
    docs = await cursor.to_list(length=limit)
    items: List[ProjectOut] = []
    for d in docs:
        items.append(await serialize_project(d, user))
    total = await db.projects.count_documents(q)
    return ProjectsListResponse(items=items, total=total)

@api_router.post("/projects/{project_id}/like")
async def like_project(project_id: str, user=Depends(get_current_user)):
    try:
        await db.likes.insert_one({
            "user_id": str(user["_id"]),
            "project_id": ObjectId(project_id),
            "created_at": datetime.utcnow(),
        })
    except Exception:
        # already liked
        pass
    like_count = await db.likes.count_documents({"project_id": ObjectId(project_id)})
    return {"liked": True, "likeCount": like_count}

@api_router.post("/projects/{project_id}/unlike")
async def unlike_project(project_id: str, user=Depends(get_current_user)):
    await db.likes.delete_one({"user_id": str(user["_id"]), "project_id": ObjectId(project_id)})
    like_count = await db.likes.count_documents({"project_id": ObjectId(project_id)})
    return {"liked": False, "likeCount": like_count}


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def on_startup():
    await ensure_indexes()

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()