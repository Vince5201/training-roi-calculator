import CostForm from './CostForm'
import CategorySelector from './CategorySelector'
import MetricSelector from './MetricSelector'

export default function LeftPanel() {
  return (
    <div className="space-y-8 pr-8">
      <CostForm />
      <div className="border-t border-border pt-8">
        <CategorySelector />
      </div>
      <div className="border-t border-border pt-8">
        <MetricSelector />
      </div>
    </div>
  )
}