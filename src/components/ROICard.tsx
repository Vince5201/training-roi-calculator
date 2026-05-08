import { useState } from 'react'
import type { ROIResult } from '@/types'
import { formatCurrency, formatPercent } from '@/utils/formatters'
import { TrendingUp, DollarSign, Clock, Target, Zap, ChevronDown, ChevronUp, Calculator, LineChart } from 'lucide-react'
import LongTermValueChart from './LongTermValueChart'
import IndustryBenchmarkCard from './IndustryBenchmarkCard'

interface ROICardProps {
  result: ROIResult | null
  categoryId?: string
}

export default function ROICard({ result, categoryId }: ROICardProps) {
  const [showCalculation, setShowCalculation] = useState(false)

  if (!result) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-text-secondary">
        <Target className="w-16 h-16 mb-4 opacity-30" />
        <p className="text-lg font-medium">填写左侧表单以计算ROI</p>
        <p className="text-sm mt-2">请录入培训成本和业务指标</p>
      </div>
    )
  }

  const getROIColor = () => {
    if (result.roiPercentage >= 100) return 'text-success'
    if (result.roiPercentage >= 0) return 'text-warning'
    return 'text-danger'
  }

  const getNetProfitColor = () => {
    if (result.netProfit >= 0) return 'text-success'
    return 'text-danger'
  }

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-primary to-primary-hover rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            <span className="text-white/80 text-sm">ROI即时快照</span>
          </div>
          <span className="px-3 py-1 bg-white/20 text-white text-xs font-medium rounded-full">
            {result.modelName}
          </span>
        </div>
        <div className="text-center py-4">
          <div className={`text-5xl font-bold tabular-nums mb-2 ${getROIColor()}`}>
            {formatPercent(result.roiPercentage)}
          </div>
          <div className="text-white/80">投资回报率</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-card rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="w-4 h-4 text-accent" />
            <span className="text-sm text-text-secondary">净收益</span>
          </div>
          <div className={`text-2xl font-bold tabular-nums ${getNetProfitColor()}`}>
            {result.netProfit >= 0 ? '+' : ''}{formatCurrency(result.netProfit)}
          </div>
        </div>

        <div className="bg-card rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-4 h-4 text-primary" />
            <span className="text-sm text-text-secondary">投资回收期</span>
          </div>
          <div className="text-2xl font-bold tabular-nums text-text-primary">
            {result.paybackPeriod.toFixed(1)}
            <span className="text-sm font-normal text-text-secondary ml-1">个月</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-card rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-warning" />
            <span className="text-sm text-text-secondary">培训总投入</span>
          </div>
          <div className="text-xl font-bold tabular-nums text-text-primary">
            {formatCurrency(result.totalCost)}
          </div>
        </div>

        <div className="bg-card rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-4 h-4 text-success" />
            <span className="text-sm text-text-secondary">预估年度收益</span>
          </div>
          <div className="text-xl font-bold tabular-nums text-text-primary">
            {formatCurrency(result.annualBenefit)}
          </div>
        </div>
      </div>

      <div className="bg-card rounded-xl shadow-sm overflow-hidden">
        <button
          onClick={() => setShowCalculation(!showCalculation)}
          className="w-full px-4 py-4 flex items-center justify-between hover:bg-background/50 transition-colors"
        >
          <div className="flex items-center gap-2">
            <Calculator className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-text-primary">查看计算过程</span>
          </div>
          {showCalculation ? (
            <ChevronUp className="w-4 h-4 text-text-secondary" />
          ) : (
            <ChevronDown className="w-4 h-4 text-text-secondary" />
          )}
        </button>
        
        {showCalculation && (
          <div className="px-4 pb-4 border-t border-border">
            <div className="pt-4 space-y-4">
              {result.calculationSteps.length > 0 ? (
                result.calculationSteps.map((step, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <span className="w-6 h-6 flex items-center justify-center bg-primary/10 text-primary text-xs font-bold rounded-full flex-shrink-0 mt-0.5">
                      {index + 1}
                    </span>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-text-primary">{step.label}</div>
                      <div className="text-xs text-text-secondary mt-1 font-mono">{step.formula}</div>
                      <div className="text-lg font-bold text-primary mt-1 tabular-nums">{step.value}</div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-sm text-text-secondary">
                  <div className="font-mono bg-background rounded-lg p-3 mb-2">
                    ROI = (年度收益 - 总成本) / 总成本 × 100%
                  </div>
                  <div className="font-mono bg-background rounded-lg p-3 mb-2">
                    净收益 = 年度收益 - 总成本
                  </div>
                  <div className="font-mono bg-background rounded-lg p-3">
                    投资回收期 = 总成本 / 月度收益
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {categoryId && (
        <IndustryBenchmarkCard 
          roiPercentage={result.roiPercentage} 
          categoryId={categoryId} 
        />
      )}

      <div className="bg-card rounded-xl shadow-sm overflow-hidden">
        <div className="px-4 py-4 flex items-center gap-2">
          <LineChart className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-text-primary">长期价值曲线</span>
          <span className="ml-auto text-xs text-text-secondary">12个月预测</span>
        </div>
        {result.monthlyValues && result.stages && (
          <LongTermValueChart 
            monthlyValues={result.monthlyValues} 
            stages={result.stages}
            totalCost={result.totalCost}
          />
        )}
      </div>
    </div>
  )
}