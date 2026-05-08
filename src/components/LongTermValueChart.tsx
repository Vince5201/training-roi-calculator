import { useState } from 'react'
import type { MonthlyValue, StageInfo } from '@/types'
import { formatCurrency } from '@/utils/formatters'

interface LongTermValueChartProps {
  monthlyValues: MonthlyValue[]
  stages: StageInfo[]
  totalCost: number
}

export default function LongTermValueChart({ monthlyValues, stages, totalCost }: LongTermValueChartProps) {
  const [viewMode, setViewMode] = useState<'monthly' | 'quarterly'>('monthly')
  
  const cumulativeValues = monthlyValues.reduce((acc, v, i) => {
    const prev = i === 0 ? 0 : acc[i - 1]
    return [...acc, prev + v.value]
  }, [] as number[])

  const maxValue = Math.max(...cumulativeValues, totalCost, 1)
  const chartHeight = 180
  const chartWidth = 400
  const padding = { top: 20, right: 20, bottom: 40, left: 60 }
  
  const innerWidth = chartWidth - padding.left - padding.right
  const innerHeight = chartHeight - padding.top - padding.bottom

  const getY = (value: number) => {
    return padding.top + innerHeight - (value / maxValue) * innerHeight
  }

  const getX = (month: number) => {
    return padding.left + ((month - 1) / 11) * innerWidth
  }

  const monthlyPoints = monthlyValues
    .map(v => `${getX(v.month)},${getY(v.value)}`)
    .join(' ')

  const cumulativePoints = cumulativeValues
    .map((v, i) => `${getX(i + 1)},${getY(v)}`)
    .join(' ')

  const monthlyAreaPoints = `${padding.left},${chartHeight - padding.bottom} ${monthlyPoints} ${chartWidth - padding.right},${chartHeight - padding.bottom}`
  const cumulativeAreaPoints = `${padding.left},${chartHeight - padding.bottom} ${cumulativePoints} ${chartWidth - padding.right},${chartHeight - padding.bottom}`

  const paybackMonth = cumulativeValues.findIndex(v => v >= totalCost) + 1
  const hasPayback = paybackMonth <= 12

  const keyMonths = [1, 3, 6, 12]
  const keyData = keyMonths.map(month => {
    const idx = month - 1
    return {
      month,
      stage: monthlyValues[idx]?.stage || '',
      monthlyValue: monthlyValues[idx]?.value || 0,
      cumulativeValue: cumulativeValues[idx] || 0
    }
  })

  const stageColors = [
    { main: '#94A3B8', light: '#F1F5F9' },
    { main: '#F59E0B', light: '#FFFBEB' },
    { main: '#10B981', light: '#ECFDF5' },
    { main: '#2563EB', light: '#EFF6FF' }
  ]

  return (
    <div className="bg-card rounded-xl p-4 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-sm font-semibold text-text-primary">长期价值曲线</h4>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode('monthly')}
            className={`px-3 py-1 text-xs font-medium rounded-lg transition-colors ${
              viewMode === 'monthly'
                ? 'bg-primary text-white'
                : 'bg-background text-text-secondary hover:bg-border'
            }`}
          >
            月度
          </button>
          <button
            onClick={() => setViewMode('quarterly')}
            className={`px-3 py-1 text-xs font-medium rounded-lg transition-colors ${
              viewMode === 'quarterly'
                ? 'bg-primary text-white'
                : 'bg-background text-text-secondary hover:bg-border'
            }`}
          >
            季度
          </button>
        </div>
      </div>

      <div className="flex justify-center gap-6 mb-3">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-primary" />
          <span className="text-xs text-text-secondary">月度收益</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-accent" />
          <span className="text-xs text-text-secondary">累计收益</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-0.5 bg-red-500 rounded" style={{background: 'repeating-linear-gradient(90deg, #EF4444, #EF4444 3px, transparent 3px, transparent 6px)'}} />
          <span className="text-xs text-text-secondary">成本线</span>
        </div>
      </div>

      <div className="flex justify-center">
        <svg width={chartWidth} height={chartHeight} className="overflow-visible">
          <defs>
            <linearGradient id="monthlyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="cumulativeGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F97316" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
            </linearGradient>
          </defs>

          {[0, 25, 50, 75, 100].map((pct) => {
            const value = (maxValue / 100) * pct
            const y = getY(value)
            return (
              <g key={pct}>
                <line
                  x1={padding.left}
                  y1={y}
                  x2={chartWidth - padding.right}
                  y2={y}
                  stroke="#E2E8F0"
                  strokeWidth="1"
                  strokeDasharray="4,3"
                />
                <text
                  x={padding.left - 8}
                  y={y + 4}
                  fontSize="10"
                  fill="#94A3B8"
                  textAnchor="end"
                >
                  {value >= 10000 ? `${(value / 10000).toFixed(0)}万` : value.toLocaleString()}
                </text>
              </g>
            )
          })}

          <line
            x1={padding.left}
            y1={getY(totalCost)}
            x2={chartWidth - padding.right}
            y2={getY(totalCost)}
            stroke="#EF4444"
            strokeWidth="2"
            strokeDasharray="6,4"
            strokeLinecap="round"
          />

          <path
            d={`M${monthlyAreaPoints} Z`}
            fill="url(#monthlyGradient)"
          />
          <path
            d={`M${cumulativeAreaPoints} Z`}
            fill="url(#cumulativeGradient)"
          />

          <polyline
            points={monthlyPoints}
            fill="none"
            stroke="#2563EB"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points={cumulativePoints}
            fill="none"
            stroke="#F97316"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {monthlyValues.map((v, i) => (
            <g key={v.month}>
              <circle
                cx={getX(v.month)}
                cy={getY(v.value)}
                r="4"
                fill="white"
                stroke="#2563EB"
                strokeWidth="2"
              />
              <circle
                cx={getX(v.month)}
                cy={getY(cumulativeValues[i])}
                r="4"
                fill="white"
                stroke="#F97316"
                strokeWidth="2"
              />
            </g>
          ))}

          {keyMonths.map(month => {
            const idx = month - 1
            const stageIndex = stages.findIndex(s => idx >= s.startMonth && idx < s.endMonth)
            const color = stageColors[stageIndex >= 0 ? stageIndex : 3]
            return (
              <g key={month}>
                <circle
                  cx={getX(month)}
                  cy={getY(cumulativeValues[idx])}
                  r="6"
                  fill="white"
                  stroke={color.main}
                  strokeWidth="3"
                />
                <circle
                  cx={getX(month)}
                  cy={getY(cumulativeValues[idx])}
                  r="3"
                  fill={color.main}
                />
              </g>
            )
          })}

          {hasPayback && (
            <g>
              <line
                x1={getX(paybackMonth)}
                y1={getY(totalCost)}
                x2={getX(paybackMonth)}
                y2={chartHeight - 10}
                stroke="#EF4444"
                strokeWidth="1.5"
                strokeDasharray="4,3"
              />
              <text
                x={getX(paybackMonth)}
                y={chartHeight - 2}
                fontSize="10"
                fill="#EF4444"
                textAnchor="middle"
                fontWeight="bold"
              >
                {paybackMonth}月回收
              </text>
            </g>
          )}

          {viewMode === 'monthly' ? (
            monthlyValues.map((v) => (
              <text
                key={`label-${v.month}`}
                x={getX(v.month)}
                y={chartHeight - 15}
                fontSize="10"
                fill="#94A3B8"
                textAnchor="middle"
              >
                {v.month}月
              </text>
            ))
          ) : (
            ['Q1', 'Q2', 'Q3', 'Q4'].map((q, i) => (
              <text
                key={q}
                x={padding.left + (i + 0.5) * (innerWidth / 4)}
                y={chartHeight - 15}
                fontSize="11"
                fill="#94A3B8"
                textAnchor="middle"
                fontWeight="600"
              >
                {q}
              </text>
            ))
          )}

          <text
            x={12}
            y={chartHeight / 2}
            fontSize="11"
            fill="#94A3B8"
            textAnchor="middle"
            transform={`rotate(-90, 12, ${chartHeight / 2})`}
          >
            金额(元)
          </text>
        </svg>
      </div>

      <div className="mt-3 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-red-500" />
          <span className="text-text-secondary">培训投入: {formatCurrency(totalCost)}</span>
        </div>
        {hasPayback && (
          <span className="text-red-500 font-semibold">投资回收期: {paybackMonth}个月</span>
        )}
      </div>

      <div className="mt-4 pt-4 border-t border-border">
        <h5 className="text-xs font-semibold text-text-secondary mb-3">关键节点</h5>
        <div className="grid grid-cols-4 gap-2">
          {keyData.map((item, idx) => {
            const colors = stageColors[idx]
            return (
              <div 
                key={item.month}
                className={`rounded-lg p-2 ${colors.light}`}
              >
                <div className="text-xs font-semibold text-text-secondary">{item.month}月</div>
                <div className="text-xs font-medium" style={{color: colors.main}}>
                  {formatCurrency(item.monthlyValue)}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}