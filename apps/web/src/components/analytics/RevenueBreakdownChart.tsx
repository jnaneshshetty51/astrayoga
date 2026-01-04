'use client'

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from 'recharts'

interface RevenueBreakdownData {
  category: string
  amount: number
  percent: number
}

interface RevenueBreakdownChartProps {
  data: RevenueBreakdownData[]
  height?: number
}

const COLORS = ['#7FAF9B', '#C97A5A', '#5B8FA8', '#C9A76C', '#9B7FAF']

export function RevenueBreakdownChart({
  data,
  height = 300,
}: RevenueBreakdownChartProps) {
  const chartData = data.map((item) => ({
    name: item.category,
    value: item.amount,
    percent: item.percent,
  }))

  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            backgroundColor: 'white',
            border: '1px solid #E5E7EB',
            borderRadius: '8px',
            padding: '8px',
          }}
          formatter={(value: number) => `₹${value.toLocaleString()}`}
        />
        <Legend
          formatter={(value) => value}
          iconType="circle"
          wrapperStyle={{ paddingTop: '20px' }}
        />
      </PieChart>
    </ResponsiveContainer>
  )
}

