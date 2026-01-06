'use client'

import React from 'react'

interface CohortData {
    month: string
    total: number
    retention: number[]
}

interface RetentionCohortChartProps {
    data: CohortData[]
    title?: string
    subtitle?: string
}

export const RetentionCohortChart: React.FC<RetentionCohortChartProps> = ({
    data,
    title = "Retention Cohorts",
    subtitle = "Percentage of active users over time"
}) => {
    if (!data || data.length === 0) {
        return (
            <div className="flex items-center justify-center min-h-[300px] border-2 border-dashed border-border rounded-lg text-text-secondary">
                No cohort data available yet.
            </div>
        )
    }

    const getColor = (percentage: number) => {
        if (percentage >= 90) return 'bg-sage-deep text-white'
        if (percentage >= 75) return 'bg-sage text-white'
        if (percentage >= 50) return 'bg-sage-soft text-text-primary'
        if (percentage >= 25) return 'bg-sage-tint text-text-primary'
        return 'bg-sand text-text-secondary'
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full border-collapse">
                <thead>
                    <tr>
                        <th className="p-3 text-left text-body-sm font-medium text-text-secondary border-b border-border bg-sand-light sticky left-0 z-10">
                            Cohort
                        </th>
                        <th className="p-3 text-center text-body-sm font-medium text-text-secondary border-b border-border bg-sand-light">
                            Size
                        </th>
                        {[...Array(Math.max(...data.map(d => d.retention.length)))].map((_, i) => (
                            <th key={i} className="p-3 text-center text-body-sm font-medium text-text-secondary border-b border-border bg-sand-light min-w-[60px]">
                                M{i}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {data.map((cohort, idx) => (
                        <tr key={idx} className="hover:bg-sand-light transition-colors">
                            <td className="p-3 text-body-sm font-medium text-text-primary border-b border-border sticky left-0 bg-white z-10 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.05)]">
                                {new Date(cohort.month).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                            </td>
                            <td className="p-3 text-center text-body-sm text-text-secondary border-b border-border">
                                {cohort.total}
                            </td>
                            {cohort.retention.map((rate, i) => (
                                <td
                                    key={i}
                                    className={`p-3 text-center text-xs font-semibold border border-white transition-all ${getColor(rate)}`}
                                    title={`${rate}% retained in month ${i}`}
                                >
                                    {rate}%
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>

            <div className="mt-4 flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-sage-deep rounded"></div>
                    <span className="text-xs text-text-secondary">90%+</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-sage rounded"></div>
                    <span className="text-xs text-text-secondary">75%+</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-sage-soft rounded"></div>
                    <span className="text-xs text-text-secondary">50%+</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-sage-tint rounded"></div>
                    <span className="text-xs text-text-secondary">25%+</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-sand rounded"></div>
                    <span className="text-xs text-text-secondary">&lt;25%</span>
                </div>
            </div>
        </div>
    )
}
