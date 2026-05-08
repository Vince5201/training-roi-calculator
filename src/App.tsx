import { useEffect, useState } from 'react'
import Header from './components/Header'
import LeftPanel from './components/LeftPanel'
import RightPanel from './components/RightPanel'
import ScenarioSimulator from './components/ScenarioSimulator'
import ReportModal from './components/ReportModal'
import { useStore } from './store/useStore'
import { generateReportData } from './utils/reportGenerator'
import { businessMetrics } from './data/businessMetrics'
import type { ReportData } from './types/report'

export default function App() {
  const { adjustedRoiResult, costs, selectedCategory, selectedSubcategory, selectedMetric, metricInput, calculateResults } = useStore()
  const [showReportModal, setShowReportModal] = useState(false)
  const [reportData, setReportData] = useState<ReportData | null>(null)

  useEffect(() => {
    calculateResults()
  }, [])

  const handleGenerateReport = () => {
    if (adjustedRoiResult && metricInput && selectedMetric) {
      const metric = businessMetrics.find(m => m.id === selectedMetric)
      const report = generateReportData(
        costs,
        adjustedRoiResult,
        selectedCategory,
        selectedSubcategory,
        metric?.name || '',
        metricInput.currentValue,
        metricInput.targetValue,
        metricInput.trackingPeriod
      )
      setReportData(report)
      setShowReportModal(true)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header onGenerateReport={adjustedRoiResult ? handleGenerateReport : undefined} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row">
          <div className="lg:w-2/5 xl:w-2/5">
            <LeftPanel />
          </div>
          <div className="lg:w-3/5 xl:w-3/5 lg:pl-8 mt-8 lg:mt-0 space-y-6">
            <RightPanel roiResult={adjustedRoiResult} categoryId={selectedCategory} />
            {adjustedRoiResult && <ScenarioSimulator />}
          </div>
        </div>
      </main>

      <ReportModal
        isOpen={showReportModal}
        onClose={() => setShowReportModal(false)}
        reportData={reportData}
      />
    </div>
  )
}