import type { CostData, MetricInput, ROIResult, CalculationStep, MonthlyValue, StageInfo } from '@/types'
import { getModelForSelection, getIsolationFactor } from '@/data/calculationModels'

const stages: StageInfo[] = [
  {
    name: '行为改变期',
    startMonth: 0,
    endMonth: 1,
    description: '知识吸收，效果尚未显现',
    coefficientRange: '0.2-0.4'
  },
  {
    name: '技能应用期',
    startMonth: 1,
    endMonth: 3,
    description: '开始应用于工作，效果初显',
    coefficientRange: '0.6-0.8'
  },
  {
    name: '习惯固化期',
    startMonth: 3,
    endMonth: 6,
    description: '形成稳定习惯，效果持续产出',
    coefficientRange: '0.9-0.95'
  },
  {
    name: '价值释放期',
    startMonth: 6,
    endMonth: 12,
    description: '综合价值最大化',
    coefficientRange: '1.0'
  }
]

const getMaturityCoefficient = (month: number): { coefficient: number; stage: string } => {
  if (month < 1) {
    const progress = month / 1
    const coefficient = 0.2 + progress * 0.2
    return { coefficient: Math.round(coefficient * 100) / 100, stage: '行为改变期' }
  } else if (month < 3) {
    const progress = (month - 1) / 2
    const coefficient = 0.6 + progress * 0.2
    return { coefficient: Math.round(coefficient * 100) / 100, stage: '技能应用期' }
  } else if (month < 6) {
    const progress = (month - 3) / 3
    const coefficient = 0.9 + progress * 0.05
    return { coefficient: Math.round(coefficient * 100) / 100, stage: '习惯固化期' }
  } else {
    return { coefficient: 1.0, stage: '价值释放期' }
  }
}

const calculateMonthlyValues = (
  annualBenefit: number,
  applicationRate: number = 1.0,
  annualDecayRate: number = 0
): MonthlyValue[] => {
  const monthlyValues: MonthlyValue[] = []
  const baseMonthlyValue = annualBenefit / 12
  const monthlyDecayRate = annualDecayRate > 0 ? 1 - Math.pow(1 - annualDecayRate, 1 / 12) : 0

  for (let month = 1; month <= 12; month++) {
    const { coefficient, stage } = getMaturityCoefficient(month)
    const decayFactor = Math.pow(1 - monthlyDecayRate, month - 1)
    const monthlyValue = baseMonthlyValue * coefficient * applicationRate * decayFactor
    
    monthlyValues.push({
      month,
      value: monthlyValue,
      maturityCoefficient: coefficient,
      stage
    })
  }

  return monthlyValues
}

export const calculateTraineeLaborCost = (costs: CostData): number => {
  return costs.traineeCount * costs.hourlyRate * costs.trainingHours
}

export const calculateTotalCost = (costs: CostData): number => {
  const laborCost = calculateTraineeLaborCost(costs)
  return (
    costs.courseDevelopment +
    costs.instructorFee +
    costs.venueEquipment +
    costs.materials +
    laborCost +
    costs.travelExpenses
  )
}

const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('zh-CN', {
    style: 'currency',
    currency: 'CNY',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value)
}

const formatNumber = (value: number): string => {
  return new Intl.NumberFormat('zh-CN').format(value)
}

const calculateProductivityModel = (
  metricInput: MetricInput,
  costs: CostData
): { annualBenefit: number; steps: CalculationStep[] } => {
  const { currentValue, targetValue, trackingPeriod, additionalParams } = metricInput
  const unitValue = additionalParams.unitValue || 2
  const workDays = additionalParams.workDays || 20
  const dailyOutput = additionalParams.dailyOutput || 100

  const improvementRate = (targetValue - currentValue) / currentValue
  const dailyImprovement = dailyOutput * improvementRate
  const monthlyImprovement = dailyImprovement * workDays
  const annualBenefit = monthlyImprovement * unitValue * costs.traineeCount * trackingPeriod

  const steps: CalculationStep[] = [
    {
      label: '产能提升率',
      formula: `(培训后产能 - 培训前产能) / 培训前产能`,
      value: `${((targetValue - currentValue) / currentValue * 100).toFixed(1)}%`
    },
    {
      label: '日均产出提升',
      formula: `培训前日均产出 × 提升率`,
      value: `${formatNumber(dailyImprovement)} 件`
    },
    {
      label: '月均产出提升',
      formula: `日均提升 × 每月工作日`,
      value: `${formatNumber(monthlyImprovement)} 件`
    },
    {
      label: '年度收益',
      formula: `月均提升 × 单件价值 × 人数 × 月数`,
      value: formatCurrency(annualBenefit)
    }
  ]

  return { annualBenefit, steps }
}

const calculateAccidentModel = (
  metricInput: MetricInput
): { annualBenefit: number; steps: CalculationStep[] } => {
  const { currentValue, targetValue, additionalParams } = metricInput
  const accidentCost = additionalParams.accidentCost || 20000
  const isolationFactor = (additionalParams.isolationFactor || 50) / 100

  const monthlyReduction = currentValue - targetValue
  const annualReduction = monthlyReduction * 12
  const annualBenefit = monthlyReduction * 12 * accidentCost * isolationFactor

  const steps: CalculationStep[] = [
    {
      label: '月度事故减少',
      formula: `培训前月均事故次数 - 培训后月均事故次数`,
      value: `${formatNumber(monthlyReduction)} 次/月`
    },
    {
      label: '年度事故减少',
      formula: `月度减少 × 12个月`,
      value: `${formatNumber(annualReduction)} 次`
    },
    {
      label: '隔离系数',
      formula: `培训在改善中贡献的占比`,
      value: `${(isolationFactor * 100).toFixed(0)}%`
    },
    {
      label: '年度收益',
      formula: `(培训前月均 - 培训后月均) × 12 × 单次成本 × 隔离系数`,
      value: formatCurrency(annualBenefit)
    }
  ]

  return { annualBenefit, steps }
}

const calculateRetentionModel = (
  metricInput: MetricInput
): { annualBenefit: number; steps: CalculationStep[] } => {
  const { currentValue, targetValue, additionalParams } = metricInput
  const totalEmployees = additionalParams.totalEmployees || 1000
  const averageSalary = additionalParams.averageSalary || 150000

  const rateReduction = (currentValue - targetValue) / 100
  const avoidedDepartures = totalEmployees * rateReduction
  const annualBenefit = avoidedDepartures * averageSalary

  const steps: CalculationStep[] = [
    {
      label: '离职率降低',
      formula: `培训前离职率 - 培训后离职率`,
      value: `${(currentValue - targetValue).toFixed(1)}%`
    },
    {
      label: '避免离职人数',
      formula: `总人数 × 离职率降低`,
      value: `${formatNumber(avoidedDepartures)} 人`
    },
    {
      label: '年度收益',
      formula: `避免离职人数 × 平均年薪`,
      value: formatCurrency(annualBenefit)
    }
  ]

  return { annualBenefit, steps }
}

const calculateSalesModel = (
  metricInput: MetricInput
): { annualBenefit: number; steps: CalculationStep[] } => {
  const { currentValue, targetValue, trackingPeriod, additionalParams } = metricInput
  const peopleCount = additionalParams.peopleCount || 50

  const monthlyIncrease = targetValue - currentValue
  const annualBenefit = monthlyIncrease * peopleCount * trackingPeriod

  const steps: CalculationStep[] = [
    {
      label: '人均月销售额提升',
      formula: `培训后 - 培训前`,
      value: formatCurrency(monthlyIncrease)
    },
    {
      label: '团队月销售额提升',
      formula: `人均提升 × 人数`,
      value: formatCurrency(monthlyIncrease * peopleCount)
    },
    {
      label: '年度收益',
      formula: `团队月提升 × 月数`,
      value: formatCurrency(annualBenefit)
    }
  ]

  return { annualBenefit, steps }
}

const calculatePromotionModel = (
  metricInput: MetricInput
): { annualBenefit: number; steps: CalculationStep[] } => {
  const { currentValue, targetValue, additionalParams } = metricInput
  const participants = additionalParams.participants || 200
  const salaryIncrease = additionalParams.salaryIncrease || 50000

  const rateIncrease = (targetValue - currentValue) / 100
  const promotionIncrease = participants * rateIncrease
  const annualBenefit = promotionIncrease * salaryIncrease

  const steps: CalculationStep[] = [
    {
      label: '晋升率提升',
      formula: `培训后晋升率 - 培训前晋升率`,
      value: `${(targetValue - currentValue).toFixed(1)}%`
    },
    {
      label: '晋升人数增量',
      formula: `参与人数 × 晋升率提升`,
      value: `${formatNumber(promotionIncrease)} 人`
    },
    {
      label: '年度收益',
      formula: `晋升增量 × 年薪增幅`,
      value: formatCurrency(annualBenefit)
    }
  ]

  return { annualBenefit, steps }
}

const calculateEfficiencyModel = (
  metricInput: MetricInput,
  costs: CostData
): { annualBenefit: number; steps: CalculationStep[] } => {
  const { currentValue, targetValue, trackingPeriod, additionalParams } = metricInput
  const dailyTasks = additionalParams.dailyTasks || 10
  const workDays = additionalParams.workDays || 20

  const timeSavedPerTask = currentValue - targetValue
  const dailyTimeSaved = timeSavedPerTask * dailyTasks
  const hourlyRate = costs.hourlyRate || 100
  const dailyBenefit = (dailyTimeSaved / 60) * hourlyRate * costs.traineeCount
  const annualBenefit = dailyBenefit * workDays * trackingPeriod

  const steps: CalculationStep[] = [
    {
      label: '单次处理时间节省',
      formula: `培训前时长 - 培训后时长`,
      value: `${formatNumber(timeSavedPerTask)} 分钟`
    },
    {
      label: '日均时间节省',
      formula: `单次节省 × 日均处理次数`,
      value: `${formatNumber(dailyTimeSaved)} 分钟`
    },
    {
      label: '日均收益',
      formula: `日均节省(小时) × 时薪 × 人数`,
      value: formatCurrency(dailyBenefit)
    },
    {
      label: '年度收益',
      formula: `日均收益 × 工作日 × 月数`,
      value: formatCurrency(annualBenefit)
    }
  ]

  return { annualBenefit, steps }
}

export const calculateROI = (
  costs: CostData,
  metricInput: MetricInput,
  categoryId: string,
  metricId: string
): ROIResult | null => {
  const totalCost = calculateTotalCost(costs)
  const model = getModelForSelection(categoryId, metricId)
  
  if (!model) return null

  let annualBenefit = 0
  let steps: CalculationStep[] = []

  switch (model.id) {
    case 'productivity': {
      const { annualBenefit: raw, steps: modelSteps } = calculateProductivityModel(metricInput, costs)
      const isolationFactor = metricInput.additionalParams?.isolationFactor 
        ? metricInput.additionalParams.isolationFactor / 100 
        : getIsolationFactor(model.id)
      annualBenefit = raw * isolationFactor
      steps = modelSteps
      break
    }
    case 'accident': {
      const { annualBenefit: raw, steps: modelSteps } = calculateAccidentModel(metricInput)
      annualBenefit = raw
      steps = modelSteps
      break
    }
    case 'retention': {
      const { annualBenefit: raw, steps: modelSteps } = calculateRetentionModel(metricInput)
      const isolationFactor = metricInput.additionalParams?.isolationFactor 
        ? metricInput.additionalParams.isolationFactor / 100 
        : getIsolationFactor(model.id)
      annualBenefit = raw * isolationFactor
      steps = modelSteps
      break
    }
    case 'sales': {
      const { annualBenefit: raw, steps: modelSteps } = calculateSalesModel(metricInput)
      const isolationFactor = metricInput.additionalParams?.isolationFactor 
        ? metricInput.additionalParams.isolationFactor / 100 
        : getIsolationFactor(model.id)
      annualBenefit = raw * isolationFactor
      steps = modelSteps
      break
    }
    case 'promotion': {
      const { annualBenefit: raw, steps: modelSteps } = calculatePromotionModel(metricInput)
      const isolationFactor = metricInput.additionalParams?.isolationFactor 
        ? metricInput.additionalParams.isolationFactor / 100 
        : getIsolationFactor(model.id)
      annualBenefit = raw * isolationFactor
      steps = modelSteps
      break
    }
    case 'efficiency': {
      const { annualBenefit: raw, steps: modelSteps } = calculateEfficiencyModel(metricInput, costs)
      const isolationFactor = metricInput.additionalParams?.isolationFactor 
        ? metricInput.additionalParams.isolationFactor / 100 
        : getIsolationFactor(model.id)
      annualBenefit = raw * isolationFactor
      steps = modelSteps
      break
    }
    default: {
      const improvement = metricInput.currentValue - metricInput.targetValue
      const monthlyBenefit = (improvement / metricInput.currentValue) * 450000
      const isolationFactor = metricInput.additionalParams?.isolationFactor 
        ? metricInput.additionalParams.isolationFactor / 100 
        : getIsolationFactor(model.id)
      annualBenefit = monthlyBenefit * 12 * isolationFactor
    }
  }

  const netProfit = annualBenefit - totalCost
  const roiPercentage = totalCost > 0 ? ((annualBenefit - totalCost) / totalCost) * 100 : 0
  const monthlyBenefit = annualBenefit / (metricInput.trackingPeriod || 12)
  const paybackPeriod = monthlyBenefit > 0 ? totalCost / monthlyBenefit : 0

  const applicationRate = (metricInput.additionalParams?.applicationRate ?? 50) / 100
  const decayRate = (metricInput.additionalParams?.decayRate ?? 5) / 100
  const monthlyValues = calculateMonthlyValues(annualBenefit, applicationRate, decayRate)

  return {
    totalCost,
    annualBenefit,
    roiPercentage,
    netProfit,
    paybackPeriod,
    modelName: model.name,
    calculationSteps: steps,
    monthlyValues,
    stages
  }
}