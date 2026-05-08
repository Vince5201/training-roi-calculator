import type { TrainingCategory } from '@/types'

export const trainingCategories: TrainingCategory[] = [
  {
    id: 'job-skill',
    name: '岗位技能',
    subcategories: ['新员工入职', '技能提升', '专业认证'],
    recommendedMetrics: ['productivity', 'error-rate']
  },
  {
    id: 'sales-service',
    name: '销售与客服',
    subcategories: ['销售技巧', '客服话术', '大客户管理'],
    recommendedMetrics: ['sales', 'customer-satisfaction']
  },
  {
    id: 'management',
    name: '管理领导力',
    subcategories: ['基层管理', '中层领导', '教练辅导'],
    recommendedMetrics: ['promotion-rate', 'retention-rate']
  },
  {
    id: 'safety-compliance',
    name: '安全合规',
    subcategories: ['生产安全', '职场安全', '合规法规'],
    recommendedMetrics: ['incident-rate']
  },
  {
    id: 'soft-skill',
    name: '软技能',
    subcategories: ['沟通协作', '时间管理', '团队建设'],
    recommendedMetrics: ['productivity', 'retention-rate']
  },
  {
    id: 'strategy',
    name: '战略业务',
    subcategories: ['数字化转型', '组织变革'],
    recommendedMetrics: ['productivity', 'sales']
  }
]