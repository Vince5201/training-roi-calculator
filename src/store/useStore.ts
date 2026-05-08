import { create } from 'zustand'
import { calculateROI } from '../utils/calculator'
import { calculateScenarioAdjustment } from '../data/scenarios'
import type { CostData, MetricInput, ROIResult, ScenarioParams } from '../types'

interface ROIStore {
  costs: CostData
  setCost: (field: keyof CostData, value: number) => void
  
  selectedCategory: string
  setSelectedCategory: (category: string) => void
  
  selectedSubcategory: string
  setSelectedSubcategory: (subcategory: string) => void
  
  selectedMetric: string | null
  setSelectedMetric: (metric: string | null) => void
  
  metricInput: MetricInput | null
  setMetricInput: (input: Partial<MetricInput>) => void
  
  scenarioParams: ScenarioParams
  setScenarioParams: (params: ScenarioParams) => void
  
  baseRoiResult: ROIResult | null
  adjustedRoiResult: ROIResult | null
  
  calculateResults: () => void
}

const initialCosts: CostData = {
  courseDevelopment: 50000,
  instructorFee: 30000,
  venueEquipment: 10000,
  materials: 5000,
  traineeCount: 100,
  hourlyRate: 100,
  trainingHours: 8,
  travelExpenses: 5000
}

const initialMetricInput: MetricInput = {
  currentValue: 10,
  targetValue: 6,
  trackingPeriod: 12,
  additionalParams: {
    accidentCost: 20000,
    applicationRate: 100,
    decayRate: 5,
    isolationFactor: 50
  }
}

export const useStore = create<ROIStore>((set, get) => ({
  costs: initialCosts,
  selectedCategory: 'safety-compliance',
  selectedSubcategory: '生产安全',
  selectedMetric: 'incident-rate',
  metricInput: initialMetricInput,
  scenarioParams: {
    applicationRate: 100,
    conversionPeriod: 1,
    decayRate: 5
  },
  baseRoiResult: null,
  adjustedRoiResult: null,

  setCost: (field, value) => {
    set(state => ({ costs: { ...state.costs, [field]: value } }))
    get().calculateResults()
  },

  setSelectedCategory: (category) => {
    set({ selectedCategory: category })
    get().calculateResults()
  },

  setSelectedSubcategory: (subcategory) => {
    set({ selectedSubcategory: subcategory })
  },

  setSelectedMetric: (metric) => {
    set({ selectedMetric: metric })
    get().calculateResults()
  },

  setMetricInput: (input) => {
    set(state => {
      const current = state.metricInput || {
        currentValue: 0,
        targetValue: 0,
        trackingPeriod: 0,
        additionalParams: {}
      }
      return {
        metricInput: {
          ...current,
          ...input,
          additionalParams: {
            ...current.additionalParams,
            ...(input.additionalParams || {})
          }
        }
      }
    })
    get().calculateResults()
  },

  setScenarioParams: (params) => {
    set({ scenarioParams: params })
    get().calculateResults()
  },

  calculateResults: () => {
    const { costs, selectedMetric, metricInput, selectedCategory, scenarioParams } = get()

    if (!selectedMetric || !metricInput || !selectedCategory) {
      set({ baseRoiResult: null, adjustedRoiResult: null })
      return
    }

    const hasValidMetricInput =
      metricInput.currentValue > 0 &&
      metricInput.targetValue > 0 &&
      metricInput.trackingPeriod > 0

    if (!hasValidMetricInput) {
      set({ baseRoiResult: null, adjustedRoiResult: null })
      return
    }

    const baseResult = calculateROI(costs, metricInput, selectedCategory, selectedMetric)
    
    if (!baseResult) {
      set({ baseRoiResult: null, adjustedRoiResult: null })
      return
    }
    
    const adjustment = calculateScenarioAdjustment(
      scenarioParams.applicationRate,
      scenarioParams.conversionPeriod,
      scenarioParams.decayRate
    )

    const adjustedBenefit = baseResult.annualBenefit * adjustment
    const netProfit = adjustedBenefit - baseResult.totalCost
    const roiPercentage = baseResult.totalCost > 0
      ? ((adjustedBenefit - baseResult.totalCost) / baseResult.totalCost) * 100
      : 0
    const monthlyBenefit = adjustedBenefit / 12
    const paybackPeriod = monthlyBenefit > 0 ? baseResult.totalCost / monthlyBenefit : 0

    const adjustedResult: ROIResult = {
      ...baseResult,
      annualBenefit: adjustedBenefit,
      netProfit,
      roiPercentage,
      paybackPeriod
    }

    set({ baseRoiResult: baseResult, adjustedRoiResult: adjustedResult })
  }
}))