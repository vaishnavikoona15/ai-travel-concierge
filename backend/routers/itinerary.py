from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from agents.budget_agent import run_budget_agent
from agents.itinerary_agent import run_itinerary_agent
import models
import uuid

router = APIRouter(prefix="/itinerary", tags=["itinerary"])

@router.post("/generate/{trip_id}")
def generate_itinerary(trip_id: str, db: Session = Depends(get_db)):
    trip = db.query(models.Trip).filter(
        models.Trip.id == uuid.UUID(trip_id)
    ).first()

    if not trip:
        raise HTTPException(status_code=404, detail="Trip not found")

    # Run Budget Agent
    budget_result = run_budget_agent(
        destination=trip.destination,
        duration_days=trip.duration_days,
        budget=float(trip.budget),
        currency=trip.currency,
        travel_style=trip.travel_style,
        interests=trip.interests
    )

    # Save budget breakdown
    breakdown = models.BudgetBreakdown(
        id=uuid.uuid4(),
        trip_id=trip.id,
        accommodation=budget_result["accommodation"],
        food=budget_result["food"],
        transport=budget_result["transport"],
        activities=budget_result["activities"],
        miscellaneous=budget_result["miscellaneous"],
        total=budget_result["total"]
    )
    db.add(breakdown)
    db.commit()

    # Run Itinerary Agent
    itinerary_result = run_itinerary_agent(
        destination=trip.destination,
        duration_days=trip.duration_days,
        budget=float(trip.budget),
        currency=trip.currency,
        travel_style=trip.travel_style,
        interests=trip.interests,
        budget_breakdown=budget_result
    )

    # Save itinerary days
    for day in itinerary_result:
        db_itinerary = models.Itinerary(
            id=uuid.uuid4(),
            trip_id=trip.id,
            day_number=day["day"],
            title=day["title"],
            activities=day["activities"],
            meals=day["meals"],
            estimated_cost=day["estimated_cost"]
        )
        db.add(db_itinerary)

    db.commit()

    return {
        "trip_id": trip_id,
        "budget_breakdown": budget_result,
        "itinerary": itinerary_result
    }