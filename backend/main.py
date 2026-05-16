from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from database import engine
from routers import trips, itinerary
import models

load_dotenv()

models.Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI Travel Concierge API",
    description="Backend API for the AI Travel Concierge platform",
    version="0.1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(trips.router)
app.include_router(itinerary.router)

@app.get("/")
def root():
    return {"status": "ok", "message": "AI Travel Concierge API is running"}

@app.get("/health")
def health():
    return {"status": "healthy"}