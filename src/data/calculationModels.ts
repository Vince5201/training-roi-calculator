import type { CalculationModel } from '@/types'

export interface ModelConfig {
  modelId: string
  isolationFactor: number
}

export const modelIsolationFactors: ModelConfig[] = [
  { modelId: 'productivity', isolationFactor: 0.65 },
  { modelId: 'accident', isolationFactor: 0.5 },
  { modelId: 'retention', isolationFactor: 0.5 },
  { modelId: 'sales', isolationFactor: 0.5 },
  { modelId: 'promotion', isolationFactor: 0.5 },
  { modelId: 'efficiency', isolationFactor: 0.5 }
]

export const getIsolationFactor = (modelId: string): number => {
  const config = modelIsolationFactors.find(m => m.modelId === modelId)
  return config?.isolationFactor || 0.5
}

export const calculationModels: CalculationModel[] = [
  {
    id: 'productivity',
    name: '产出提升模型',
    categoryIds: ['job-skill', 'strategy'],
    metricIds: ['productivity'],
    parameters: [
      { id: 'unitValue', label: '单件价值', unit: '元', defaultValue: 2, required: true },
      { id: 'workDays', label: '每月工作日', unit: '天', defaultValue: 20, required: true },
      { id: 'dailyOutput', label: '培训前日均产出', unit: '件', defaultValue: 100, required: true },
      { id: 'isolationFactor', label: '隔离系数', unit: '%', defaultValue: 65, required: false },
      { id: 'applicationRate', label: '应用率', unit: '%', defaultValue: 50, required: false },
      { id: 'decayRate', label: '衰减率', unit: '%/年', defaultValue: 5, required: false }
    ]
  },
  {
    id: 'accident',
    name: '事故规避模型',
    categoryIds: ['safety-compliance'],
    metricIds: ['incident-rate'],
    parameters: [
      { id: 'accidentCost', label: '单次事故平均成本', unit: '元', defaultValue: 20000, required: true },
      { id: 'isolationFactor', label: '隔离系数', unit: '%', defaultValue: 50, required: false, description: '培训在改善中贡献的占比' },
      { id: 'applicationRate', label: '应用率', unit: '%', defaultValue: 50, required: false },
      { id: 'decayRate', label: '衰减率', unit: '%/年', defaultValue: 5, required: false }
    ]
  },
  {
    id: 'retention',
    name: '留存价值模型',
    categoryIds: ['management', 'soft-skill'],
    metricIds: ['retention-rate'],
    parameters: [
      { id: 'totalEmployees', label: '总人数', unit: '人', defaultValue: 1000, required: true },
      { id: 'averageSalary', label: '平均年薪', unit: '元', defaultValue: 150000, required: true },
      { id: 'isolationFactor', label: '隔离系数', unit: '%', defaultValue: 50, required: false },
      { id: 'applicationRate', label: '应用率', unit: '%', defaultValue: 50, required: false },
      { id: 'decayRate', label: '衰减率', unit: '%/年', defaultValue: 5, required: false }
    ]
  },
  {
    id: 'sales',
    name: '收入增长模型',
    categoryIds: ['sales-service', 'strategy'],
    metricIds: ['sales', 'customer-satisfaction'],
    parameters: [
      { id: 'peopleCount', label: '人数', unit: '人', defaultValue: 50, required: true },
      { id: 'isolationFactor', label: '隔离系数', unit: '%', defaultValue: 50, required: false },
      { id: 'applicationRate', label: '应用率', unit: '%', defaultValue: 50, required: false },
      { id: 'decayRate', label: '衰减率', unit: '%/年', defaultValue: 5, required: false }
    ]
  },
  {
    id: 'promotion',
    name: '晋升加速模型',
    categoryIds: ['management'],
    metricIds: ['promotion-rate'],
    parameters: [
      { id: 'participants', label: '参与人数', unit: '人', defaultValue: 200, required: true },
      { id: 'salaryIncrease', label: '晋升后年薪增幅', unit: '元', defaultValue: 50000, required: true },
      { id: 'isolationFactor', label: '隔离系数', unit: '%', defaultValue: 50, required: false },
      { id: 'applicationRate', label: '应用率', unit: '%', defaultValue: 50, required: false },
      { id: 'decayRate', label: '衰减率', unit: '%/年', defaultValue: 5, required: false }
    ]
  },
  {
    id: 'efficiency',
    name: '效率提升模型',
    categoryIds: ['soft-skill', 'job-skill'],
    metricIds: ['processing-time', 'error-rate'],
    parameters: [
      { id: 'dailyTasks', label: '日均处理次数', unit: '次', defaultValue: 10, required: true },
      { id: 'workDays', label: '每月工作日', unit: '天', defaultValue: 20, required: true },
      { id: 'isolationFactor', label: '隔离系数', unit: '%', defaultValue: 50, required: false },
      { id: 'applicationRate', label: '应用率', unit: '%', defaultValue: 50, required: false },
      { id: 'decayRate', label: '衰减率', unit: '%/年', defaultValue: 5, required: false }
    ]
  }
]

export const getModelForSelection = (categoryId: string, metricId: string): CalculationModel | undefined => {
  return calculationModels.find(
    model => model.categoryIds.includes(categoryId) && model.metricIds.includes(metricId)
  ) || calculationModels.find(
    model => model.categoryIds.includes(categoryId)
  ) || calculationModels.find(
    model => model.metricIds.includes(metricId)
  )
}