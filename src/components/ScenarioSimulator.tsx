import { useState } from 'react'
import { scenarioPresets, calculateScenarioAdjustment } from '@/data/scenarios'
import { formatCurrency, formatPercent } from '@/utils/formatters'
import { useStore } from '../store/useStore'

export default function ScenarioSimulator() {
  const { baseRoiResult, scenarioParams, setScenarioParams } = useStore()
  const [selectedPreset, setSelectedPreset] = useState('baseline')
  
  const baseAnnualBenefit = baseRoiResult?.annualBenefit || 0
  const totalCost = baseRoiResult?.totalCost || 0

  interface ScenarioResult {
    preset: typeof scenarioPresets[0]
    roiPercentage: number
    netProfit: number
    paybackPeriod: number
    annualBenefit: number
  }

  const scenarioResults: ScenarioResult[] = scenarioPresets.map(preset => {
    const adjustment = calculateScenarioAdjustment(
      preset.applicationRate,
      preset.conversionPeriod,
      preset.decayRate
    )
    const adjustedBenefit = baseAnnualBenefit * adjustment
    const netProfit = adjustedBenefit - totalCost
    const roiPercentage = totalCost > 0 ? ((adjustedBenefit - totalCost) / totalCost) * 100 : 0
    const monthlyBenefit = adjustedBenefit / 12
    const paybackPeriod = monthlyBenefit > 0 ? totalCost / monthlyBenefit : 0

    return {
      preset,
      roiPercentage,
      netProfit,
      paybackPeriod,
      annualBenefit: adjustedBenefit
    }
  })

  const handlePresetSelect = (presetId: string) => {
    setSelectedPreset(presetId)
    const preset = scenarioPresets.find(p => p.id === presetId)
    if (preset) {
      const params = {
        applicationRate: preset.applicationRate,
        conversionPeriod: preset.conversionPeriod,
        decayRate: preset.decayRate
      }
      setScenarioParams(params)
    }
  }

  const handleParamChange = (param: keyof typeof scenarioParams, value: number) => {
    const newParams = { ...scenarioParams, [param]: value }
    setScenarioParams(newParams)
    
    const preset = scenarioPresets.find(
      p => p.applicationRate === newParams.applicationRate &&
           p.conversionPeriod === newParams.conversionPeriod &&
           p.decayRate === newParams.decayRate
    )
    setSelectedPreset(preset?.id || 'custom')
  }

  const getPresetColor = (index: number) => {
    const colors = [
      { border: 'border-red-500', bg: 'bg-red-50', text: 'text-red-600', selected: 'ring-red-500' },
      { border: 'border-amber-500', bg: 'bg-amber-50', text: 'text-amber-600', selected: 'ring-amber-500' },
      { border: 'border-green-500', bg: 'bg-green-50', text: 'text-green-600', selected: 'ring-green-500' },
      { border: 'border-blue-500', bg: 'bg-blue-50', text: 'text-blue-600', selected: 'ring-blue-500' }
    ]
    return colors[index]
  }

  return (
    <div className="bg-card rounded-xl p-6 shadow-sm">
      <h4 className="text-sm font-medium text-text-secondary mb-4">情景模拟器</h4>

      <div className="grid grid-cols-4 gap-3 mb-6">
        {scenarioResults.map((result, index) => {
          const colors = getPresetColor(index)
          const isSelected = selectedPreset === result.preset.id
          return (
            <button
              key={result.preset.id}
              onClick={() => handlePresetSelect(result.preset.id)}
              className={`p-4 rounded-xl border-2 transition-all text-left ${
                isSelected
                  ? `${colors.border} ${colors.bg} ring-2 ${colors.selected} shadow-md`
                  : 'border-border hover:border-primary/50'
              }`}
            >
              <div className="text-2xl mb-2">{result.preset.emoji}</div>
              <div className="text-sm font-medium text-text-primary mb-1">
                {result.preset.name}
              </div>
              <div className="text-lg font-bold tabular-nums mb-2" style={{ color: isSelected ? colors.text : '' }}>
                {formatPercent(result.roiPercentage)}
              </div>
              <div className="text-xs text-text-secondary mb-1">
                净收益 {result.netProfit >= 0 ? '+' : ''}{formatCurrency(result.netProfit)}
              </div>
              <div className="text-xs text-text-secondary">
                回收期 {result.paybackPeriod.toFixed(1)}个月
              </div>
            </button>
          )
        })}
      </div>

      <div className="space-y-6">
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-text-secondary">学员应用率</label>
            <span className="text-sm font-medium text-primary">{scenarioParams.applicationRate}%</span>
          </div>
          <input
            type="range"
            min="30"
            max="90"
            step="10"
            value={scenarioParams.applicationRate}
            onChange={(e) => handleParamChange('applicationRate', parseInt(e.target.value))}
            className="w-full h-2 bg-background rounded-lg appearance-none cursor-pointer accent-primary"
          />
          <div className="flex justify-between text-xs text-text-secondary mt-1">
            <span>30%</span>
            <span>90%</span>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-text-secondary">技能转化周期</label>
            <span className="text-sm font-medium text-primary">{scenarioParams.conversionPeriod}个月</span>
          </div>
          <input
            type="range"
            min="1"
            max="3"
            step="1"
            value={scenarioParams.conversionPeriod}
            onChange={(e) => handleParamChange('conversionPeriod', parseInt(e.target.value))}
            className="w-full h-2 bg-background rounded-lg appearance-none cursor-pointer accent-primary"
          />
          <div className="flex justify-between text-xs text-text-secondary mt-1">
            <span>1个月</span>
            <span>3个月</span>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-text-secondary">效果衰减率</label>
            <span className="text-sm font-medium text-primary">{scenarioParams.decayRate}%/年</span>
          </div>
          <input
            type="range"
            min="0"
            max="15"
            step="5"
            value={scenarioParams.decayRate}
            onChange={(e) => handleParamChange('decayRate', parseInt(e.target.value))}
            className="w-full h-2 bg-background rounded-lg appearance-none cursor-pointer accent-primary"
          />
          <div className="flex justify-between text-xs text-text-secondary mt-1">
            <span>0%/年</span>
            <span>15%/年</span>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <span className="text-text-secondary">当前情景调整后</span>
          <div className="flex items-center gap-4">
            <span className="text-text-secondary">
              ROI: <span className="font-bold tabular-nums" style={{ color: scenarioResults[1].roiPercentage >= 100 ? '#10B981' : scenarioResults[1].roiPercentage >= 0 ? '#D97706' : '#EF4444' }}>
                {formatPercent(scenarioResults.find(r => r.preset.id === selectedPreset)?.roiPercentage || 0)}
              </span>
            </span>
            <span className="text-text-secondary">
              净收益: <span className="font-bold tabular-nums" style={{ color: (scenarioResults.find(r => r.preset.id === selectedPreset)?.netProfit || 0) >= 0 ? '#10B981' : '#EF4444' }}>
                {formatCurrency(scenarioResults.find(r => r.preset.id === selectedPreset)?.netProfit || 0)}
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}