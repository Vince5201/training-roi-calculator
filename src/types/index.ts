export interface CostData {
  courseDevelopment: number
  instructorFee: number
  venueEquipment: number
  materials: number
  traineeCount: number
  hourlyRate: number
  trainingHours: number
  travelExpenses: number
}

export interface BusinessMetric {
  id: string
  name: string
  emoji: string
  unit: string
}

export interface TrainingCategory {
  id: string
  name: string
  subcategories: string[]
  recommendedMetrics: string[]
}

export interface ModelParameter {
  id: string
  label: string
  unit: string
  defaultValue?: number
  required: boolean
  description?: string
}

export interface CalculationModel {
  id: string
  name: string
  categoryIds: string[]
  metricIds: string[]
  parameters: ModelParameter[]
}

export interface MetricInput {
  currentValue: number
  targetValue: number
  trackingPeriod: number
  additionalParams: Record<string, number>
}

export interface CalculationStep {
  label: string
  formula: string
  value: string
}

export interface MonthlyValue {
  month: number
  value: number
  maturityCoefficient: number
  stage: string
}

export interface StageInfo {
  name: string
  startMonth: number
  endMonth: number
  description: string
  coefficientRange: string
}

export interface ROIResult {
  totalCost: number
  annualBenefit: number
  roiPercentage: number
  netProfit: number
  paybackPeriod: number
  modelName: string
  calculationSteps: CalculationStep[]
  monthlyValues: MonthlyValue[]
  stages: StageInfo[]
}

export interface ScenarioParams {
  applicationRate: number
  conversionPeriod: number
  decayRate: number
}

export interface ScenarioPreset {
  id: string
  name: string
  emoji: string
  applicationRate: number
  conversionPeriod: number
  decayRate: number
  description: string
}

export interface ScenarioResult {
  preset: ScenarioPreset
  roiPercentage: number
  netProfit: number
  paybackPeriod: number
  annualBenefit: number
}

export interface FormState {
  costs: CostData
  selectedCategory: string
  selectedSubcategory: string
  selectedMetric: string | null
  metricInput: MetricInput | null
}