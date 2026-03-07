import yfinance as yf
import re

class MarketDataFetcher:
    def __init__(self):
        self.ticker_map = {
            "tesla": "TSLA",
            "apple": "AAPL",
            "google": "GOOGL",
            "microsoft": "MSFT",
            "amazon": "AMZN",
            "meta": "META",
            "netflix": "NFLX",
            "nvidia": "NVDA",
            "bitcoin": "BTC-USD",
            "btc": "BTC-USD",
            "ethereum": "ETH-USD"
        }

    def _extract_ticker(self, text: str):
        text = text.lower()
        
        for company, ticker in self.ticker_map.items():
            if company in text:
                return ticker
        
       
        match = re.search(r'\b[A-Z]{2,5}\b', text.upper())
        if match:
            candidate = match.group(0)
            if candidate not in ["WHAT", "WHEN", "HOW", "PRICE", "STOCK"]:
                return candidate
            
        return None

    def get_stock_price(self, query: str):
        ticker = self._extract_ticker(query)
        if not ticker:
            return None

        try:
            stock = yf.Ticker(ticker)
            hist = stock.history(period="1d")
            
            if hist.empty:
                print(f"⚠️ YFinance Warning: No data found for {ticker}")
                return None
                
            current_price = hist['Close'].iloc[-1]
            return {
                "symbol": ticker,
                "price": round(current_price, 2),
                "currency": "USD",
                "volume": int(hist['Volume'].iloc[-1])
            }
        except Exception as e:
            print(f"❌ Market Data Error for {ticker}: {e}")
            return None