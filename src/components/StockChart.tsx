import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';

export interface StockChartProps {
  symbol?: string;
  price?: number;
  changePercent?: number;
}

// Mock time vs price data (trend reflects changePercent)
function getMockData(price: number, changePercent: number): { time: string; price: number }[] {
  const points = 7;
  const totalChange = (changePercent / 100) * price;
  const step = totalChange / (points - 1);
  const base = price - totalChange;
  return Array.from({ length: points }, (_, i) => ({
    time: `${9 + i}:00`,
    price: Math.round((base + step * i) * 100) / 100,
  }));
}

export default function StockChart({
  symbol = 'SPY',
  price = 425.5,
  changePercent = 1.24,
}: StockChartProps = {}) {
  const isPositive = changePercent >= 0;
  const data = getMockData(price, changePercent);
  const color = isPositive ? '#22c55e' : '#ef4444';

  return (
    <div className="mt-3 w-full rounded-lg overflow-hidden">
      <div className="flex items-baseline gap-2 mb-1">
        <span className="font-semibold text-slate-800 dark:text-slate-100">{symbol}</span>
        <span className="text-slate-600 dark:text-slate-300">${price.toFixed(2)}</span>
        <span
          className="text-sm font-medium"
          style={{ color: isPositive ? '#22c55e' : '#ef4444' }}
        >
          {isPositive ? '+' : ''}{changePercent.toFixed(2)}%
        </span>
      </div>
      <div className="h-[200px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 4, right: 4, left: 4, bottom: 4 }}>
            <defs>
              <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.4} />
                <stop offset="100%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="time"
              tick={{ fontSize: 10 }}
              stroke="#94a3b8"
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              domain={['auto', 'auto']}
              hide
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--tw-bg-opacity, 1)',
                border: '1px solid #e2e8f0',
                borderRadius: '0.5rem',
                fontSize: '12px',
              }}
              formatter={(value: number) => [`$${value.toFixed(2)}`, 'Price']}
              labelFormatter={(label) => `Time: ${label}`}
            />
            <Area
              type="monotone"
              dataKey="price"
              stroke={color}
              strokeWidth={2}
              fill="url(#areaGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
