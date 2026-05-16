from sqlalchemy import Column, String, Integer, Numeric, ARRAY, TIMESTAMP, ForeignKey
from sqlalchemy.dialects.postgresql import UUID, JSONB
from sqlalchemy.sql import func
from database import Base
import uuid

class User(Base):
    __tablename__ = "users"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    email = Column(String(255), unique=True, nullable=False)
    name = Column(String(255))
    travel_style = Column(String(50))
    created_at = Column(TIMESTAMP, server_default=func.now())

class Trip(Base):
    __tablename__ = "trips"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"))
    destination = Column(String(255), nullable=False)
    duration_days = Column(Integer, nullable=False)
    budget = Column(Numeric(12, 2), nullable=False)
    currency = Column(String(10), default="INR")
    interests = Column(ARRAY(String))
    travel_style = Column(String(50))
    status = Column(String(50), default="pending")
    created_at = Column(TIMESTAMP, server_default=func.now())

class Itinerary(Base):
    __tablename__ = "itineraries"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    trip_id = Column(UUID(as_uuid=True), ForeignKey("trips.id"))
    day_number = Column(Integer, nullable=False)
    title = Column(String(255))
    activities = Column(JSONB)
    meals = Column(JSONB)
    estimated_cost = Column(Numeric(12, 2))
    created_at = Column(TIMESTAMP, server_default=func.now())

class BudgetBreakdown(Base):
    __tablename__ = "budget_breakdowns"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    trip_id = Column(UUID(as_uuid=True), ForeignKey("trips.id"))
    accommodation = Column(Numeric(12, 2))
    food = Column(Numeric(12, 2))
    transport = Column(Numeric(12, 2))
    activities = Column(Numeric(12, 2))
    miscellaneous = Column(Numeric(12, 2))
    total = Column(Numeric(12, 2))
    created_at = Column(TIMESTAMP, server_default=func.now())