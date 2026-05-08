import { formatCurrency } from '@/utils/formatters'
import { calculateTraineeLaborCost } from '@/utils/calculator'
import { useStore } from '../store/useStore'

export default function CostForm() {
  const { costs, setCost } = useStore()
  const laborCost = calculateTraineeLaborCost(costs)

  const handleNumberChange = (field: keyof typeof costs, value: string) => {
    const numValue = parseFloat(value) || 0
    setCost(field, numValue)
  }

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-text-primary">培训成本录入</h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            课程开发费
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary">¥</span>
            <input
              type="number"
              value={costs.courseDevelopment || ''}
              onChange={(e) => handleNumberChange('courseDevelopment', e.target.value)}
              className="w-full pl-8 pr-4 py-3 border border-border rounded-xl focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all"
              placeholder="0"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            讲师费
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary">¥</span>
            <input
              type="number"
              value={costs.instructorFee || ''}
              onChange={(e) => handleNumberChange('instructorFee', e.target.value)}
              className="w-full pl-8 pr-4 py-3 border border-border rounded-xl focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all"
              placeholder="0"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            场地设备费
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary">¥</span>
            <input
              type="number"
              value={costs.venueEquipment || ''}
              onChange={(e) => handleNumberChange('venueEquipment', e.target.value)}
              className="w-full pl-8 pr-4 py-3 border border-border rounded-xl focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all"
              placeholder="0"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            教材物料费
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary">¥</span>
            <input
              type="number"
              value={costs.materials || ''}
              onChange={(e) => handleNumberChange('materials', e.target.value)}
              className="w-full pl-8 pr-4 py-3 border border-border rounded-xl focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all"
              placeholder="0"
            />
          </div>
        </div>

        <div className="bg-background rounded-xl p-4">
          <label className="block text-sm font-medium text-text-secondary mb-3">
            学员工时成本
          </label>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs text-text-secondary mb-1">人数</label>
              <input
                type="number"
                value={costs.traineeCount || ''}
                onChange={(e) => handleNumberChange('traineeCount', e.target.value)}
                className="w-full px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none text-sm"
                placeholder="0"
              />
            </div>
            <div>
              <label className="block text-xs text-text-secondary mb-1">时薪(元)</label>
              <input
                type="number"
                value={costs.hourlyRate || ''}
                onChange={(e) => handleNumberChange('hourlyRate', e.target.value)}
                className="w-full px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none text-sm"
                placeholder="0"
              />
            </div>
            <div>
              <label className="block text-xs text-text-secondary mb-1">培训时长(时)</label>
              <input
                type="number"
                value={costs.trainingHours || ''}
                onChange={(e) => handleNumberChange('trainingHours', e.target.value)}
                className="w-full px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none text-sm"
                placeholder="0"
              />
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-border">
            <div className="flex justify-between items-center">
              <span className="text-sm text-text-secondary">计算结果</span>
              <span className="text-lg font-bold text-primary">{formatCurrency(laborCost)}</span>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            差旅交通费
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary">¥</span>
            <input
              type="number"
              value={costs.travelExpenses || ''}
              onChange={(e) => handleNumberChange('travelExpenses', e.target.value)}
              className="w-full pl-8 pr-4 py-3 border border-border rounded-xl focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all"
              placeholder="0"
            />
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-primary to-primary-hover rounded-xl p-4">
        <div className="flex justify-between items-center">
          <span className="text-white/80 font-medium">总成本</span>
          <span className="text-white text-2xl font-bold tabular-nums">
            {formatCurrency(
              costs.courseDevelopment +
              costs.instructorFee +
              costs.venueEquipment +
              costs.materials +
              laborCost +
              costs.travelExpenses
            )}
          </span>
        </div>
      </div>
    </div>
  )
}