import type { ReportData, ReportCostBreakdown } from '@/types/report'
import type { CostData, ROIResult } from '@/types'
import { getBenchmarkForCategory, calculatePercentile, getPerformanceRating, getPerformanceDescription } from '@/data/industryBenchmarks'
import { scenarioPresets, calculateScenarioAdjustment } from '@/data/scenarios'

export const generateReportData = (
  costs: CostData,
  roiResult: ROIResult,
  categoryId: string,
  subcategory: string,
  metricName: string,
  currentValue: number,
  targetValue: number,
  trackingPeriod: number
): ReportData => {
  const costBreakdown: ReportCostBreakdown = {
    course: costs.courseDevelopment,
    instructor: costs.instructorFee,
    venue: costs.venueEquipment,
    material: costs.materials,
    labor: costs.traineeCount * costs.hourlyRate * costs.trainingHours,
    travel: costs.travelExpenses
  }

  const scenarios = scenarioPresets.map(preset => {
    const adjustment = calculateScenarioAdjustment(
      preset.applicationRate,
      preset.conversionPeriod,
      preset.decayRate
    )
    const adjustedBenefit = roiResult.annualBenefit * adjustment
    const netBenefit = adjustedBenefit - roiResult.totalCost
    const roiPercentage = roiResult.totalCost > 0 
      ? ((adjustedBenefit - roiResult.totalCost) / roiResult.totalCost) * 100 
      : 0
    const monthlyBenefit = adjustedBenefit / 12
    const paybackMonths = monthlyBenefit > 0 ? roiResult.totalCost / monthlyBenefit : 0

    return {
      name: preset.name,
      emoji: preset.emoji,
      roi: Math.round(roiPercentage),
      netBenefit: Math.round(netBenefit),
      paybackMonths: Math.round(paybackMonths * 10) / 10
    }
  })

  const valueCurve = [1, 3, 6, 12].map(month => {
    const idx = month - 1
    const cumulative = roiResult.monthlyValues
      .slice(0, month)
      .reduce((sum, v) => sum + v.value, 0)
    return {
      month,
      monthly: Math.round(roiResult.monthlyValues[idx]?.value || 0),
      cumulative: Math.round(cumulative),
      phase: roiResult.monthlyValues[idx]?.stage || ''
    }
  })

  const benchmark = getBenchmarkForCategory(categoryId)
  let industryBenchmark = null
  if (benchmark) {
    const percentile = calculatePercentile(roiResult.roiPercentage, benchmark)
    const rating = getPerformanceRating(percentile)
    industryBenchmark = {
      type: benchmark.name,
      range: `${benchmark.roiMin}%-${benchmark.roiMax}%`,
      userPosition: getPerformanceDescription(percentile, benchmark.name),
      percentile,
      rating: rating.label
    }
  }

  const metricChange = `${currentValue} → ${targetValue}（追踪${trackingPeriod}个月）`

  return {
    projectName: `${subcategory}培训项目`,
    trainingType: `${subcategory}`,
    categoryId,
    subcategory,
    cost: {
      total: roiResult.totalCost,
      breakdown: costBreakdown
    },
    benefit: {
      annual: Math.round(roiResult.annualBenefit),
      model: roiResult.modelName,
      calculation: roiResult.calculationSteps.length > 0
        ? roiResult.calculationSteps[roiResult.calculationSteps.length - 1].formula
        : ''
    },
    roi: {
      percentage: Math.round(roiResult.roiPercentage),
      netBenefit: Math.round(roiResult.netProfit),
      paybackMonths: Math.round(roiResult.paybackPeriod * 10) / 10
    },
    scenarios,
    valueCurve,
    industryBenchmark,
    generatedAt: new Date().toLocaleDateString('zh-CN'),
    generatedBy: '培训ROI量化工具',
    metricName,
    metricChange,
    calculationSteps: roiResult.calculationSteps
  }
}