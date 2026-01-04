'use client'

import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

interface BarChartData {
  name: string
  [key: string]: string | number
}

interface BarChartProps {
  data: BarChartData[]
  dataKeys: { key: string; name: string; color: string }[]
  height?: number
  xAxisKey?: string
}

export function BarChart({
  data,
  dataKeys,
  height = 300,
  xAxisKey = 'name',
}: BarChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <RechartsBarChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
        <XAxis
          dataKey={xAxisKey}
          stroke="#6B7280"
          style={{ fontSize: '12px' }}
        />
        <YAxis stroke="#6B7280" style={{ fontSize: '12px' }} />
        <Tooltip
          contentStyle={{
            backgroundColor: 'white',
            border: '1px solid #E5E7EB',
            borderRadius: '8px',
            padding: '8px',
          }}
        />
        <Legend />
        {dataKeys.map(({ key, name, color }) => (
          <Bar key={key} dataKey={key} fill={color} name={name} />
        ))}
      </RechartsBarChart>
    </ResponsiveContainer>
  )
}

