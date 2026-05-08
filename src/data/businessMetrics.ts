import type { BusinessMetric } from '@/types'

export const businessMetrics: BusinessMetric[] = [
  { id: 'error-rate', name: '错误率/缺陷率', emoji: '📉', unit: '次/月' },
  { id: 'productivity', name: '人均产出/产能', emoji: '📈', unit: '%' },
  { id: 'retention-rate', name: '离职率/留存率', emoji: '👥', unit: '%' },
  { id: 'promotion-rate', name: '晋升通过率', emoji: '🎯', unit: '%' },
  { id: 'customer-satisfaction', name: '客户满意度', emoji: '⭐', unit: '分' },
  { id: 'incident-rate', name: '事故发生率', emoji: '⚠️', unit: '次/月' },
  { id: 'sales', name: '销售额/客单价', emoji: '💰', unit: '元' },
  { id: 'processing-time', name: '平均处理时长', emoji: '⏱️', unit: '小时' }
]