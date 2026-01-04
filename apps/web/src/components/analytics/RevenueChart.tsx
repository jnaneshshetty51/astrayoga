'use client'

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

interface RevenueData {
  month: string
  revenue: number
  clients?: number
}

interface RevenueChartProps {
  data: RevenueData[]
  height?: number
}

export function RevenueChart({ data, height = 300 }: RevenueChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
        <XAxis
          dataKey="month"
          stroke="#6B7280"
          style={{ fontSize: '12px' }}
        />
        <YAxis
          stroke="#6B7280"
          style={{ fontSize: '12px' }}
          tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: 'white',
            border: '1px solid #E5E7EB',
            borderRadius: '8px',
            padding: '8px',
          }}
          formatter={(value: number) => [`₹${value.toLocaleString()}`, 'Revenue']}
        />
        <Legend />
        <Line
          type="monotone"
          dataKey="revenue"
          stroke="#7FAF9B"
          strokeWidth={2}
          name="Revenue"
          dot={{ fill: '#7FAF9B', r: 4 }}
          activeDot={{ r: 6 }}
        />
        {data[0]?.clients !== undefined && (
          <Line
            type="monotone"
            dataKey="clients"
            stroke="#C97A5A"
            strokeWidth={2}
            name="Clients"
            dot={{ fill: '#C97A5A', r: 4 }}
            activeDot={{ r: 6 }}
          />
        )}
      </LineChart>
    </ResponsiveContainer>
  )
}

