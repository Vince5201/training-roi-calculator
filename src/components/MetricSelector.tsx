import { businessMetrics } from '@/data/businessMetrics'
import { trainingCategories } from '@/data/trainingCategories'
import { getModelForSelection } from '@/data/calculationModels'
import { useStore } from '../store/useStore'

export default function MetricSelector() {
  const { selectedCategory, selectedMetric, metricInput, setSelectedMetric, setMetricInput } = useStore()
  const category = trainingCategories.find((cat) => cat.id === selectedCategory)
  const recommendedMetrics = category?.recommendedMetrics || []
  const currentMetric = businessMetrics.find((m) => m.id === selectedMetric)
  const currentModel = selectedCategory && selectedMetric 
    ? getModelForSelection(selectedCategory, selectedMetric) 
    : null

  const isRecommended = (metricId: string) => recommendedMetrics.includes(metricId)

  const handleAdditionalParamChange = (paramId: string, value: string) => {
    const numValue = parseFloat(value) || 0
    const currentParams = metricInput?.additionalParams || {}
    setMetricInput({
      additionalParams: {
        ...currentParams,
        [paramId]: numValue
      }
    })
  }

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-text-primary">业务指标选择</h3>
      
      <div className="grid grid-cols-2 gap-3">
        {businessMetrics.map((metric) => (
          <button
            key={metric.id}
            onClick={() => setSelectedMetric(selectedMetric === metric.id ? null : metric.id)}
            className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all text-left ${
              selectedMetric === metric.id
                ? 'border-primary bg-primary/5'
                : isRecommended(metric.id) && selectedCategory
                ? 'border-accent/50 bg-accent/5 hover:border-accent'
                : 'border-border hover:border-primary/50'
            }`}
          >
            <span className="text-2xl">{metric.emoji}</span>
            <div>
              <div className="font-medium text-text-primary text-sm">{metric.name}</div>
              {isRecommended(metric.id) && selectedCategory && (
                <div className="text-xs text-accent mt-1">推荐</div>
              )}
            </div>
          </button>
        ))}
      </div>

      {selectedMetric && currentMetric && (
        <div className="bg-background rounded-xl p-4 space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">{currentMetric.emoji}</span>
            <span className="font-medium text-text-primary">{currentMetric.name}</span>
            {currentModel && (
              <span className="ml-auto px-3 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full">
                {currentModel.name}
              </span>
            )}
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs text-text-secondary mb-1">当前值</label>
              <input
                type="number"
                value={metricInput?.currentValue || ''}
                onChange={(e) =>
                  setMetricInput({ currentValue: parseFloat(e.target.value) || 0 })
                }
                className="w-full px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none text-sm"
                placeholder="0"
              />
              <span className="text-xs text-text-secondary">{currentMetric.unit}</span>
            </div>
            <div>
              <label className="block text-xs text-text-secondary mb-1">目标值</label>
              <input
                type="number"
                value={metricInput?.targetValue || ''}
                onChange={(e) =>
                  setMetricInput({ targetValue: parseFloat(e.target.value) || 0 })
                }
                className="w-full px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none text-sm"
                placeholder="0"
              />
              <span className="text-xs text-text-secondary">{currentMetric.unit}</span>
            </div>
            <div>
              <label className="block text-xs text-text-secondary mb-1">追踪周期(月)</label>
              <input
                type="number"
                value={metricInput?.trackingPeriod || ''}
                onChange={(e) =>
                  setMetricInput({ trackingPeriod: parseFloat(e.target.value) || 0 })
                }
                className="w-full px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none text-sm"
                placeholder="0"
              />
            </div>
          </div>

          {currentModel && currentModel.parameters.length > 0 && (
            <div className="pt-4 border-t border-border">
              <div className="text-sm font-medium text-text-secondary mb-3">
                模型参数配置
              </div>
              <div className="grid grid-cols-2 gap-3">
                {currentModel.parameters.map((param) => (
                  <div key={param.id}>
                    <div className="flex items-center gap-1">
                      <label className="block text-xs text-text-secondary mb-1">
                        {param.label}
                      </label>
                      {param.description && (
                        <span className="text-xs text-accent">({param.description})</span>
                      )}
                    </div>
                    <input
                      type="number"
                      value={metricInput?.additionalParams[param.id] || param.defaultValue || ''}
                      onChange={(e) => handleAdditionalParamChange(param.id, e.target.value)}
                      className="w-full px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none text-sm"
                      placeholder={`${param.defaultValue || 0}`}
                    />
                    <span className="text-xs text-text-secondary">{param.unit}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}