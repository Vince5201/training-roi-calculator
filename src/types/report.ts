export interface ReportCostBreakdown {
  course: number
  instructor: number
  venue: number
  material: number
  labor: number
  travel: number
}

export interface ReportCost {
  total: number
  breakdown: ReportCostBreakdown
}

export interface ReportBenefit {
  annual: number
  model: string
  calculation: string
}

export interface ReportROI {
  percentage: number
  netBenefit: number
  paybackMonths: number
}

export interface ReportScenario {
  name: string
  emoji: string
  roi: number
  netBenefit: number
  paybackMonths: number
}

export interface ReportValueCurvePoint {
  month: number
  monthly: number
  cumulative: number
  phase: string
}

export interface ReportIndustryBenchmark {
  type: string
  range: string
  userPosition: string
  percentile: number
  rating: string
}

export interface ReportData {
  projectName: string
  trainingType: string
  categoryId: string
  subcategory: string
  cost: ReportCost
  benefit: ReportBenefit
  roi: ReportROI
  scenarios: ReportScenario[]
  valueCurve: ReportValueCurvePoint[]
  industryBenchmark: ReportIndustryBenchmark | null
  generatedAt: string
  generatedBy: string
  metricName: string
  metricChange: string
  calculationSteps: { label: string; formula: string; value: string }[]
}

export type ReportTemplate = 'boss' | 'detailed' | 'simple'