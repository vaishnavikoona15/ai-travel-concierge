from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List, Optional
from database import get_db
import models
import uuid

router = APIRouter(prefix="/trips", tags=["trips"])

class TripCreate(BaseModel):
    destination: str
    duration_days: int
    budget: float
    currency: str = "INR"
    interests: List[str]
    travel_style: str

class TripResponse(BaseModel):
    id: str
    destination: str
    duration_days: int
    budget: float
    currency: str
    interests: List[str]
    travel_style: str
    status: str

    class Config:
        from_attributes = True

@router.post("/", response_model=TripResponse)
def create_trip(trip: TripCreate, db: Session = Depends(get_db)):
    db_trip = models.Trip(
        id=uuid.uuid4(),
        destination=trip.destination,
        duration_days=trip.duration_days,
        budget=trip.budget,
        currency=trip.currency,
        interests=trip.interests,
        travel_style=trip.travel_style,
        status="pending"
    )
    db.add(db_trip)
    db.commit()
    db.refresh(db_trip)

    db_trip.id = str(db_trip.id)
    return db_trip

@router.get("/{trip_id}", response_model=TripResponse)
def get_trip(trip_id: str, db: Session = Depends(get_db)):
    trip = db.query(models.Trip).filter(
        models.Trip.id == uuid.UUID(trip_id)
    ).first()
    if not trip:
        raise HTTPException(status_code=404, detail="Trip not found")
    trip.id = str(trip.id)
    return trip

@router.get("/", response_model=List[TripResponse])
def list_trips(db: Session = Depends(get_db)):
    trips = db.query(models.Trip).all()
    for trip in trips:
        trip.id = str(trip.id)
    return trips