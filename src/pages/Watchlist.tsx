import { useState, useMemo } from 'react';
import { Search, TrendingUp, TrendingDown } from 'lucide-react';

export interface WatchlistAsset {
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  marketCap: string;
}

const MOCK_ASSETS: WatchlistAsset[] = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 225.32, change24h: 1.24, marketCap: '$3.48T' },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 248.76, change24h: -2.15, marketCap: '$789B' },
  { symbol: 'BTC', name: 'Bitcoin', price: 67234.5, change24h: 3.82, marketCap: '$1.32T' },
  { symbol: 'ETH', name: 'Ethereum', price: 3456.2, change24h: -0.94, marketCap: '$415B' },
  { symbol: 'NVDA', name: 'NVIDIA Corporation', price: 138.42, change24h: 4.12, marketCap: '$3.41T' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 178.91, change24h: 0.56, marketCap: '$2.25T' },
];

export default function Watchlist() {
  const [search, setSearch] = useState('');

  const filteredAssets = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return MOCK_ASSETS;
    return MOCK_ASSETS.filter(
      (a) =>
        a.symbol.toLowerCase().includes(q) ||
        a.name.toLowerCase().includes(q)
    );
  }, [search]);

  return (
    <div className="p-4 md:p-6 max-w-5xl mx-auto bg-gpt-dark">
      <h1 className="text-2xl font-semibold text-gray-100 mb-6">
        Watchlist
      </h1>

      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
        <input
          type="text"
          placeholder="Search assets..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-600 bg-gray-700/30 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gpt-blue/50 focus:border-gpt-blue transition-shadow"
        />
      </div>

      <div className="rounded-xl border border-gray-700 bg-gpt-light overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-700 bg-gpt-sidebar/50">
                <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Symbol
                </th>
                <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider text-right">
                  Price
                </th>
                <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider text-right">
                  24h Change
                </th>
                <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider text-right">
                  Market Cap
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {filteredAssets.map((asset) => {
                const isPositive = asset.change24h >= 0;
                return (
                  <tr
                    key={asset.symbol}
                    className="hover:bg-gray-700/20 transition-colors"
                  >
                    <td className="px-4 py-3 font-medium text-gray-100">
                      {asset.symbol}
                    </td>
                    <td className="px-4 py-3 text-gray-300">
                      {asset.name}
                    </td>
                    <td className="px-4 py-3 text-gray-100 text-right tabular-nums">
                      ${asset.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span
                        className={`inline-flex items-center gap-1 font-medium tabular-nums ${
                          isPositive ? 'text-emerald-400' : 'text-red-400'
                        }`}
                      >
                        {isPositive ? (
                          <TrendingUp className="w-4 h-4 shrink-0" />
                        ) : (
                          <TrendingDown className="w-4 h-4 shrink-0" />
                        )}
                        {isPositive ? '+' : ''}{asset.change24h.toFixed(2)}%
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-300 text-right tabular-nums">
                      {asset.marketCap}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filteredAssets.length === 0 && (
          <p className="px-4 py-8 text-center text-gray-500">
            No assets match your search.
          </p>
        )}
      </div>
    </div>
  );
}
