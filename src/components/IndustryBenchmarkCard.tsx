import { useState } from 'react'
import { 
  getBenchmarkForCategory, 
  calculatePercentile, 
  getPerformanceRating, 
  getPerformanceDescription 
} from '@/data/industryBenchmarks'
import { formatPercent } from '@/utils/formatters'
import { Trophy, ChevronDown, ChevronUp, Info } from 'lucide-react'

interface IndustryBenchmarkCardProps {
  roiPercentage: number
  categoryId: string
}

export default function IndustryBenchmarkCard({ roiPercentage, categoryId }: IndustryBenchmarkCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  
  const benchmark = getBenchmarkForCategory(categoryId)
  
  if (!benchmark) {
    return null
  }
  
  const percentile = calculatePercentile(roiPercentage, benchmark)
  const rating = getPerformanceRating(percentile)
  const description = getPerformanceDescription(percentile, benchmark.name)

  return (
    <div className="bg-card rounded-xl shadow-sm overflow-hidden">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-4 py-3 flex items-center justify-between hover:bg-background/50 transition-colors"
      >
        <div className="flex items-center gap-2">
          <Trophy className="w-4 h-4 text-amber-500" />
          <span className="text-sm font-medium text-text-primary">行业对标</span>
          <span className={`ml-2 px-2 py-0.5 rounded-full text-xs font-medium ${rating.color} bg-background`}>
            {rating.emoji} {rating.label}
          </span>
        </div>
        {isExpanded ? (
          <ChevronUp className="w-4 h-4 text-text-secondary" />
        ) : (
          <ChevronDown className="w-4 h-4 text-text-secondary" />
        )}
      </button>

      {isExpanded && (
        <div className="px-4 pb-4">
          <div className="p-4 bg-background rounded-xl">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-sm text-text-secondary">你的ROI</div>
                <div className="text-3xl font-bold text-primary tabular-nums">
                  {formatPercent(roiPercentage)}
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-text-secondary">分位数</div>
                <div className="text-2xl font-bold tabular-nums" style={{ color: rating.color }}>
                  {percentile}%
                </div>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-text-secondary">基准范围</span>
                <span className="font-medium text-text-primary">
                  {benchmark.name} ({formatPercent(benchmark.roiMin)}-{formatPercent(benchmark.roiMax)})
                </span>
              </div>
              <div className="relative h-3 bg-border rounded-full overflow-hidden">
                <div 
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary/20 to-primary/60 rounded-full"
                  style={{ width: `${((benchmark.roiMax - benchmark.roiMin) / 400) * 100}%` }}
                />
                <div 
                  className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-primary rounded-full shadow-md border-2 border-white"
                  style={{ 
                    left: `${Math.min(98, Math.max(2, ((roiPercentage - benchmark.roiMin) / (benchmark.roiMax - benchmark.roiMin)) * 100))}%`,
                    transform: 'translate(-50%, -50%)'
                  }}
                />
              </div>
              <div className="flex justify-between text-xs text-text-secondary mt-1">
                <span>{formatPercent(benchmark.roiMin)}</span>
                <span>{formatPercent(benchmark.roiMax)}</span>
              </div>
            </div>

            <div className="mb-4 p-3 bg-background rounded-lg">
              <div className="flex items-start gap-2">
                <span className="text-xl">{rating.emoji}</span>
                <div>
                  <div className="font-medium text-text-primary">{rating.label}</div>
                  <div className="text-sm text-text-secondary">{description}</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-background rounded-lg">
                <div className="text-xs text-text-secondary mb-1">行业基准ROI</div>
                <div className="font-medium text-text-primary">
                  {formatPercent(benchmark.roiMin)}-{formatPercent(benchmark.roiMax)}
                </div>
              </div>
              <div className="p-3 bg-background rounded-lg">
                <div className="text-xs text-text-secondary mb-1">回收期参考</div>
                <div className="font-medium text-text-primary">
                  {benchmark.paybackPeriodUnit === '视事故率' 
                    ? '视事故率' 
                    : `${benchmark.paybackPeriodMin}-${benchmark.paybackPeriodMax}个月`
                  }
                </div>
              </div>
            </div>

            <div className="mt-4 p-3 bg-amber-50 rounded-lg flex items-start gap-2">
              <Info className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <div className="text-xs text-amber-800">
                <div>行业基准数据来源于ATD、Phillips ROI Institute等研究机构，仅供参考。</div>
                <div className="mt-1">实际ROI受多种因素影响，包括企业规模、培训质量、员工参与度等。</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}