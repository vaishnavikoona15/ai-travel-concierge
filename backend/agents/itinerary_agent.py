from langchain_openai import ChatOpenAI
from langchain.prompts import ChatPromptTemplate
from dotenv import load_dotenv
import json
import os

load_dotenv()

llm = ChatOpenAI(
    model="gpt-4o-mini",
    temperature=0.7,
    openai_api_key=os.getenv("OPENAI_API_KEY")
)

itinerary_prompt = ChatPromptTemplate.from_template("""
You are an expert travel planner specializing in personalized itineraries for Indian travelers.

Trip Details:
- Destination: {destination}
- Duration: {duration_days} days
- Total Budget: {budget} {currency}
- Travel Style: {travel_style}
- Interests: {interests}

Budget Allocation:
- Accommodation: {accommodation} {currency}
- Food: {food} {currency}
- Transport: {transport} {currency}
- Activities: {activities} {currency}

Rules:
1. Do NOT overload the day — max 3 attractions per day
2. Balance travel time and walking distance
3. Include local hidden gems, not just tourist spots
4. Suggest specific meal timings and local restaurants
5. Optimize route to minimize commute fatigue
6. Tailor recommendations to the travel style and interests

Respond ONLY with a valid JSON array, no markdown, no explanation:
[
  {{
    "day": 1,
    "title": "<theme for the day>",
    "activities": [
      {{
        "time": "<HH:MM>",
        "name": "<activity name>",
        "description": "<brief description>",
        "duration_hours": <number>,
        "cost": <number>,
        "type": "<attraction|food|transport|rest>"
      }}
    ],
    "meals": {{
      "breakfast": "<restaurant name and dish>",
      "lunch": "<restaurant name and dish>",
      "dinner": "<restaurant name and dish>"
    }},
    "estimated_cost": <number>,
    "local_tip": "<one insider tip for the day>"
  }}
]
""")

def run_itinerary_agent(
    destination: str,
    duration_days: int,
    budget: float,
    currency: str,
    travel_style: str,
    interests: list,
    budget_breakdown: dict
) -> list:
    chain = itinerary_prompt | llm
    response = chain.invoke({
        "destination": destination,
        "duration_days": duration_days,
        "budget": budget,
        "currency": currency,
        "travel_style": travel_style,
        "interests": interests,
        "accommodation": budget_breakdown.get("accommodation", 0),
        "food": budget_breakdown.get("food", 0),
        "transport": budget_breakdown.get("transport", 0),
        "activities": budget_breakdown.get("activities", 0),
    })

    raw = response.content.strip()
    return json.loads(raw)