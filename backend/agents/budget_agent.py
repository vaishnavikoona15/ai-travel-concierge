from langchain_openai import ChatOpenAI
from langchain.prompts import ChatPromptTemplate
from dotenv import load_dotenv
import json
import os

load_dotenv()

llm = ChatOpenAI(
    model="gpt-4o-mini",
    temperature=0.3,
    openai_api_key=os.getenv("OPENAI_API_KEY")
)

budget_prompt = ChatPromptTemplate.from_template("""
You are an expert travel budget planner specializing in trips from India.

Trip Details:
- Destination: {destination}
- Duration: {duration_days} days
- Total Budget: {budget} {currency}
- Travel Style: {travel_style}
- Interests: {interests}

Your job is to:
1. Break down the budget intelligently across accommodation, food, transport, activities, and miscellaneous
2. Give smart cost-saving tips specific to this destination
3. Flag if the budget is too low and suggest adjustments
4. Suggest cheaper alternatives where possible (e.g. nearby cities, off-season travel)

Respond ONLY with a valid JSON object, no markdown, no explanation:
{{
    "accommodation": <number>,
    "food": <number>,
    "transport": <number>,
    "activities": <number>,
    "miscellaneous": <number>,
    "total": <number>,
    "tips": [<string>, <string>, <string>],
    "warnings": [<string>],
    "alternatives": [<string>]
}}
""")

def run_budget_agent(destination: str, duration_days: int, budget: float, currency: str, travel_style: str, interests: list) -> dict:
    chain = budget_prompt | llm
    response = chain.invoke({
        "destination": destination,
        "duration_days": duration_days,
        "budget": budget,
        "currency": currency,
        "travel_style": travel_style,
        "interests": interests
    })
    
    raw = response.content.strip()
    return json.loads(raw)