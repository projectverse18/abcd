from fastapi import FastAPI, APIRouter, Depends, HTTPException, status
from fastapi.responses import StreamingResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional, Dict
import uuid
from datetime import datetime, timezone
from emergentintegrations.llm.chat import LlmChat, UserMessage
import asyncio
import json

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Pydantic Models
class User(BaseModel):
    model_config = ConfigDict(extra="ignore")
    uid: str
    email: str
    name: Optional[str] = None
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
    streak_count: int = 0
    total_sessions: int = 0
    badges: List[str] = []

class UserCreate(BaseModel):
    uid: str
    email: str
    name: Optional[str] = None

class ChatMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    session_id: str
    user_id: str
    message: str
    role: str
    timestamp: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class ChatRequest(BaseModel):
    user_id: str
    session_id: str
    message: str

class MeditationSession(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    type: str  # mudra, guided, sound
    duration: int  # in seconds
    timestamp: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class SoundSession(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    frequency: str
    duration: int
    timestamp: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class DiscussionRoom(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    description: str
    participants: List[str] = []
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class DiscussionMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    room_id: str
    user_id: str
    user_name: str
    message: str
    timestamp: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class CorporateInquiry(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    company_name: str
    contact_email: str
    contact_name: str
    phone: Optional[str] = None
    services_interested: List[str]
    message: Optional[str] = None
    timestamp: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class BlogPost(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    title: str
    excerpt: str
    category: str
    image_url: str
    read_time: int
    published_at: str

class MediaContent(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    title: str
    description: str
    thumbnail: str
    duration: str
    category: str
    type: str  # movie, series

# Routes
@api_router.get("/")
async def root():
    return {"message": "Nirvaha API - Harmony of Mind"}

# User routes
@api_router.post("/users", response_model=User)
async def create_user(user: UserCreate):
    existing = await db.users.find_one({"uid": user.uid}, {"_id": 0})
    if existing:
        return User(**existing)
    
    user_obj = User(**user.model_dump())
    doc = user_obj.model_dump()
    await db.users.insert_one(doc)
    return user_obj

@api_router.get("/users/{user_id}", response_model=User)
async def get_user(user_id: str):
    user = await db.users.find_one({"uid": user_id}, {"_id": 0})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return User(**user)

@api_router.put("/users/{user_id}/streak")
async def update_streak(user_id: str):
    result = await db.users.update_one(
        {"uid": user_id},
        {"$inc": {"streak_count": 1}}
    )
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="User not found")
    return {"message": "Streak updated"}

@api_router.post("/users/{user_id}/badges")
async def add_badge(user_id: str, badge: str):
    result = await db.users.update_one(
        {"uid": user_id},
        {"$addToSet": {"badges": badge}}
    )
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="User not found")
    return {"message": "Badge added", "badge": badge}

# Chat routes with GPT-4o
@api_router.post("/chat/send")
async def send_chat_message(request: ChatRequest):
    # Save user message
    user_msg = ChatMessage(
        session_id=request.session_id,
        user_id=request.user_id,
        message=request.message,
        role="user"
    )
    await db.chat_messages.insert_one(user_msg.model_dump())
    
    # Get chat history for context
    history = await db.chat_messages.find(
        {"session_id": request.session_id},
        {"_id": 0}
    ).sort("timestamp", -1).limit(10).to_list(10)
    
    # Initialize LLM
    chat = LlmChat(
        api_key=os.environ.get('EMERGENT_LLM_KEY'),
        session_id=request.session_id,
        system_message="You are ZenAI, a compassionate spiritual wellness companion. You guide users through meditation, mindfulness, and healing practices rooted in ancient wisdom. Be warm, supportive, and insightful."
    ).with_model("openai", "gpt-4o")
    
    # Send message to LLM
    response = await chat.send_message(UserMessage(text=request.message))
    
    # Save AI response
    ai_msg = ChatMessage(
        session_id=request.session_id,
        user_id=request.user_id,
        message=response,
        role="assistant"
    )
    await db.chat_messages.insert_one(ai_msg.model_dump())
    
    return {"response": response}

@api_router.get("/chat/history/{session_id}")
async def get_chat_history(session_id: str):
    messages = await db.chat_messages.find(
        {"session_id": session_id},
        {"_id": 0}
    ).sort("timestamp", 1).to_list(100)
    return {"messages": messages}

# Meditation routes
@api_router.post("/meditation/sessions", response_model=MeditationSession)
async def create_meditation_session(session: MeditationSession):
    doc = session.model_dump()
    await db.meditation_sessions.insert_one(doc)
    
    # Update user stats
    await db.users.update_one(
        {"uid": session.user_id},
        {"$inc": {"total_sessions": 1}}
    )
    
    return session

@api_router.get("/meditation/sessions/{user_id}")
async def get_meditation_sessions(user_id: str):
    sessions = await db.meditation_sessions.find(
        {"user_id": user_id},
        {"_id": 0}
    ).sort("timestamp", -1).to_list(50)
    return {"sessions": sessions}

# Sound Healing routes
@api_router.get("/sound/frequencies")
async def get_frequencies():
    frequencies = [
        {"hz": "432", "name": "Universal Harmony", "description": "Natural frequency of the universe"},
        {"hz": "528", "name": "Love Frequency", "description": "DNA repair and transformation"},
        {"hz": "639", "name": "Connection", "description": "Harmonious relationships"},
        {"hz": "741", "name": "Awakening", "description": "Intuition and expression"},
        {"hz": "852", "name": "Spiritual Order", "description": "Returning to spiritual balance"}
    ]
    return {"frequencies": frequencies}

@api_router.post("/sound/sessions", response_model=SoundSession)
async def create_sound_session(session: SoundSession):
    doc = session.model_dump()
    await db.sound_sessions.insert_one(doc)
    return session

# Discussion Room routes
@api_router.get("/discussion/rooms")
async def get_discussion_rooms():
    rooms = await db.discussion_rooms.find({}, {"_id": 0}).to_list(100)
    if not rooms:
        # Create default rooms
        default_rooms = [
            {"id": str(uuid.uuid4()), "name": "Mindfulness Circle", "description": "Share your mindfulness journey", "participants": [], "created_at": datetime.now(timezone.utc).isoformat()},
            {"id": str(uuid.uuid4()), "name": "Healing Hearts", "description": "Support and healing", "participants": [], "created_at": datetime.now(timezone.utc).isoformat()},
            {"id": str(uuid.uuid4()), "name": "Ancient Wisdom", "description": "Explore spiritual teachings", "participants": [], "created_at": datetime.now(timezone.utc).isoformat()}
        ]
        await db.discussion_rooms.insert_many(default_rooms)
        rooms = default_rooms
    return {"rooms": rooms}

@api_router.post("/discussion/rooms/{room_id}/join")
async def join_room(room_id: str, user_id: str):
    result = await db.discussion_rooms.update_one(
        {"id": room_id},
        {"$addToSet": {"participants": user_id}}
    )
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Room not found")
    return {"message": "Joined room"}

@api_router.post("/discussion/messages", response_model=DiscussionMessage)
async def post_discussion_message(message: DiscussionMessage):
    doc = message.model_dump()
    await db.discussion_messages.insert_one(doc)
    return message

@api_router.get("/discussion/messages/{room_id}")
async def get_discussion_messages(room_id: str):
    messages = await db.discussion_messages.find(
        {"room_id": room_id},
        {"_id": 0}
    ).sort("timestamp", 1).to_list(100)
    return {"messages": messages}

# Corporate Wellness routes
@api_router.post("/corporate/inquiries", response_model=CorporateInquiry)
async def create_corporate_inquiry(inquiry: CorporateInquiry):
    doc = inquiry.model_dump()
    await db.corporate_inquiries.insert_one(doc)
    return inquiry

# OTT Content routes
@api_router.get("/ott/blogs")
async def get_blogs():
    blogs = [
        {"id": "1", "title": "The Power of Mindful Breathing", "excerpt": "Discover how conscious breathing transforms your mind", "category": "Meditation", "image_url": "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800", "read_time": 5, "published_at": "2025-01-15"},
        {"id": "2", "title": "Ancient Chakra Healing", "excerpt": "Explore the seven energy centers of your body", "category": "Healing", "image_url": "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?w=800", "read_time": 8, "published_at": "2025-01-10"},
        {"id": "3", "title": "Sound Therapy Benefits", "excerpt": "How healing frequencies restore balance", "category": "Sound", "image_url": "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800", "read_time": 6, "published_at": "2025-01-05"}
    ]
    return {"blogs": blogs}

@api_router.get("/ott/media")
async def get_media():
    media = [
        {"id": "1", "title": "Journey to Inner Peace", "description": "A transformative meditation documentary", "thumbnail": "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=800", "duration": "45 min", "category": "Documentary", "type": "movie"},
        {"id": "2", "title": "Mindful Living Series", "description": "12 episodes on conscious living", "thumbnail": "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800", "duration": "20 min/ep", "category": "Series", "type": "series"},
        {"id": "3", "title": "Yoga & Wellness", "description": "Ancient practices for modern life", "thumbnail": "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800", "duration": "30 min", "category": "Wellness", "type": "movie"}
    ]
    return {"media": media}

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()