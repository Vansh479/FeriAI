from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from app.modules.market_data import MarketDataFetcher
from app.modules.generator import generate_response

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

market_fetcher = MarketDataFetcher()

class ChatRequest(BaseModel):
    message: str
    history: list = []

@app.post("/api/chat")
async def chat_endpoint(request: ChatRequest):
    message = request.message
    
    ticker_data = market_fetcher.get_stock_price(message)
    
    if ticker_data:
        return {
            "role": "bot",
            "content": f"Here is the latest data for {ticker_data['symbol']}.",
            "chartData": ticker_data,
            "sources": ["Yahoo Finance API"]
        }

    
    ai_response = generate_response(query=message)
    
    return {
        "role": "bot",
        "content": ai_response,
        "sources": [" AI (Local Interference)"],
        "confidence": 0.85
    }