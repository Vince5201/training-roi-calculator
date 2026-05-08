export interface IndustryBenchmark {
  id: string
  name: string
  categoryIds: string[]
  roiMin: number
  roiMax: number
  paybackPeriodMin: number
  paybackPeriodMax: number
  paybackPeriodUnit: string
}

export const industryBenchmarks: IndustryBenchmark[] = [
  {
    id: 'sales',
    name: '销售方法论培训',
    categoryIds: ['sales-service'],
    roiMin: 200,
    roiMax: 400,
    paybackPeriodMin: 3,
    paybackPeriodMax: 6,
    paybackPeriodUnit: '个月'
  },
  {
    id: 'leadership',
    name: '领导力发展',
    categoryIds: ['management'],
    roiMin: 150,
    roiMax: 350,
    paybackPeriodMin: 6,
    paybackPeriodMax: 12,
    paybackPeriodUnit: '个月'
  },
  {
    id: 'onboarding',
    name: '入职培训',
    categoryIds: ['job-skill'],
    roiMin: 100,
    roiMax: 300,
    paybackPeriodMin: 3,
    paybackPeriodMax: 6,
    paybackPeriodUnit: '个月'
  },
  {
    id: 'compliance',
    name: '合规安全培训',
    categoryIds: ['safety-compliance'],
    roiMin: 30,
    roiMax: 200,
    paybackPeriodMin: 0,
    paybackPeriodMax: 0,
    paybackPeriodUnit: '视事故率'
  },
  {
    id: 'technical',
    name: '技术技能培训',
    categoryIds: ['job-skill', 'strategy'],
    roiMin: 50,
    roiMax: 250,
    paybackPeriodMin: 6,
    paybackPeriodMax: 12,
    paybackPeriodUnit: '个月'
  },
  {
    id: 'customer-service',
    name: '客户服务培训',
    categoryIds: ['sales-service', 'soft-skill'],
    roiMin: 100,
    roiMax: 300,
    paybackPeriodMin: 3,
    paybackPeriodMax: 9,
    paybackPeriodUnit: '个月'
  }
]

export const getBenchmarkForCategory = (categoryId: string): IndustryBenchmark | null => {
  return industryBenchmarks.find(b => b.categoryIds.includes(categoryId)) || null
}

export const calculatePercentile = (roi: number, benchmark: IndustryBenchmark): number => {
  const range = benchmark.roiMax - benchmark.roiMin
  if (range <= 0) return 50
  
  const normalizedRoi = Math.max(0, Math.min(1, (roi - benchmark.roiMin) / range))
  return Math.round(normalizedRoi * 100)
}

export const getPerformanceRating = (percentile: number): { label: string; emoji: string; color: string } => {
  if (percentile < 25) {
    return { label: '偏低', emoji: '🔴', color: 'text-red-600' }
  } else if (percentile < 50) {
    return { label: '一般', emoji: '🟡', color: 'text-amber-600' }
  } else if (percentile < 75) {
    return { label: '良好', emoji: '🟢', color: 'text-green-600' }
  } else {
    return { label: '优秀', emoji: '🏆', color: 'text-blue-600' }
  }
}

export const getPerformanceDescription = (percentile: number, benchmarkName: string): string => {
  if (percentile < 25) {
    return `低于${benchmarkName}均值，建议优化培训方案和效果追踪机制`
  } else if (percentile < 50) {
    return `处于${benchmarkName}中等水平，有提升空间`
  } else if (percentile < 75) {
    return `高于${benchmarkName}均值，处于行业中上水平（前30%）`
  } else {
    return `显著高于${benchmarkName}均值，处于行业领先水平（前10%）`
  }
}