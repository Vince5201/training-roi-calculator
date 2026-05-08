import ROICard from './ROICard'
import type { ROIResult } from '@/types'

interface RightPanelProps {
  roiResult: ROIResult | null
  categoryId?: string
}

export default function RightPanel({ roiResult, categoryId }: RightPanelProps) {
  return (
    <div>
      <ROICard result={roiResult} categoryId={categoryId} />
    </div>
  )
}