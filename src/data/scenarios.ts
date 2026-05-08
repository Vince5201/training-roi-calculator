import type { ScenarioPreset } from '@/types'

export const scenarioPresets: ScenarioPreset[] = [
  {
    id: 'pessimistic',
    name: '悲观情景',
    emoji: '😰',
    applicationRate: 30,
    conversionPeriod: 3,
    decayRate: 15,
    description: '只有少数学员应用，效果快速衰减'
  },
  {
    id: 'baseline',
    name: '基准情景',
    emoji: '😊',
    applicationRate: 50,
    conversionPeriod: 2,
    decayRate: 5,
    description: '一半学员应用，效果缓慢衰减'
  },
  {
    id: 'optimistic',
    name: '乐观情景',
    emoji: '🚀',
    applicationRate: 70,
    conversionPeriod: 1,
    decayRate: 0,
    description: '大多数学员应用，效果持久'
  },
  {
    id: 'best',
    name: '最佳情景',
    emoji: '🌟',
    applicationRate: 90,
    conversionPeriod: 1,
    decayRate: 0,
    description: '几乎全员应用，效果最大化'
  }
]

export const getConversionCoefficient = (period: number): number => {
  switch (period) {
    case 1:
      return 1.0
    case 2:
      return 0.9
    case 3:
      return 0.8
    default:
      return 0.9
  }
}

export const calculateScenarioAdjustment = (
  applicationRate: number,
  conversionPeriod: number,
  decayRate: number
): number => {
  const baseRate = 50
  const conversionCoef = getConversionCoefficient(conversionPeriod)
  const decayCoef = 1 - decayRate / 100
  
  return (applicationRate / baseRate) * conversionCoef * decayCoef
}