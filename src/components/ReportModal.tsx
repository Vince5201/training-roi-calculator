import { useState } from 'react'
import type { ReportData, ReportTemplate } from '@/types/report'
import { X, FileText, Briefcase, BookOpen, Download, Loader2 } from 'lucide-react'

interface ReportModalProps {
  isOpen: boolean
  onClose: () => void
  reportData: ReportData | null
}

const formatCurrency = (value: number): string => {
  if (value >= 10000) {
    return `¥${(value / 10000).toFixed(1)}万`
  }
  return `¥${value.toLocaleString()}`
}

const formatPercent = (value: number): string => {
  return `${value}%`
}

const templates = [
  { id: 'boss' as ReportTemplate, name: '老板版', icon: Briefcase, description: '2页PPT风格，适合向高层汇报' },
  { id: 'detailed' as ReportTemplate, name: '汇报版', icon: BookOpen, description: '5-8页详细报告，适合正式汇报' },
  { id: 'simple' as ReportTemplate, name: '精简版', icon: FileText, description: '1页摘要，适合微信/邮件分享' }
]

export default function ReportModal({ isOpen, onClose, reportData }: ReportModalProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<ReportTemplate>('boss')
  const [isGenerating, setIsGenerating] = useState(false)

  if (!isOpen || !reportData) return null

  const generateReportHTML = () => {
    setIsGenerating(true)
    
    setTimeout(() => {
      const reportContent = document.getElementById('report-content')
      if (reportContent) {
        const printWindow = window.open('', '_blank')
        if (printWindow) {
          printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
              <title>${reportData.projectName} - ROI报告</title>
              <style>
                @page { size: A4; margin: 15mm; }
                body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif; color: #1F2937; }
                .primary { color: #2563EB; }
                .accent { color: #F97316; }
                .success { color: #10B981; }
                .warning { color: #F59E0B; }
                .danger { color: #EF4444; }
                .text-secondary { color: #6B7280; }
                .text-sm { font-size: 12px; }
                .text-base { font-size: 14px; }
                .text-lg { font-size: 18px; }
                .text-xl { font-size: 24px; }
                .text-2xl { font-size: 32px; }
                .text-3xl { font-size: 48px; }
                .text-4xl { font-size: 64px; }
                .font-bold { font-weight: 700; }
                .font-medium { font-weight: 500; }
                .tabular-nums { font-variant-numeric: tabular-nums; }
                .text-center { text-align: center; }
                .text-right { text-align: right; }
                .mb-2 { margin-bottom: 8px; }
                .mb-4 { margin-bottom: 16px; }
                .mb-6 { margin-bottom: 24px; }
                .mt-4 { margin-top: 16px; }
                .p-4 { padding: 16px; }
                .p-6 { padding: 24px; }
                .border-b { border-bottom: 1px solid #E5E7EB; }
                .border { border: 1px solid #E5E7EB; }
                .rounded { border-radius: 8px; }
                .bg-primary { background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%); color: white; }
                .bg-card { background: #FFFFFF; }
                .bg-background { background: #F8FAFC; }
                .grid { display: grid; }
                .grid-cols-2 { grid-template-columns: repeat(2, 1fr); }
                .grid-cols-3 { grid-template-columns: repeat(3, 1fr); }
                .grid-cols-4 { grid-template-columns: repeat(4, 1fr); }
                .gap-4 { gap: 16px; }
                .flex { display: flex; }
                .items-center { align-items: center; }
                .justify-between { justify-content: space-between; }
                .justify-center { justify-content: center; }
                .gap-2 { gap: 8px; }
                .w-full { width: 100%; }
                .table { width: 100%; border-collapse: collapse; }
                .table th, .table td { border: 1px solid #E5E7EB; padding: 8px 12px; text-align: left; font-size: 12px; }
                .table th { background: #F3F4F6; font-weight: 600; }
                .page-break { page-break-after: always; }
                .header { font-size: 10px; color: #9CA3AF; margin-bottom: 20px; }
                .footer { font-size: 10px; color: #9CA3AF; text-align: center; margin-top: 20px; }
              </style>
            </head>
            <body>
              ${reportContent.innerHTML}
            </body>
            </html>
          `)
          printWindow.document.close()
          printWindow.focus()
          printWindow.print()
        }
      }
      setIsGenerating(false)
    }, 1500)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      
      <div className="relative bg-card rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h3 className="text-lg font-medium text-text-primary">生成报告</h3>
          <button onClick={onClose} className="p-2 hover:bg-background rounded-lg">
            <X className="w-5 h-5 text-text-secondary" />
          </button>
        </div>

        {!isGenerating ? (
          <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
            <div className="grid grid-cols-3 gap-4 mb-6">
              {templates.map(template => {
                const Icon = template.icon
                return (
                  <button
                    key={template.id}
                    onClick={() => setSelectedTemplate(template.id)}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      selectedTemplate === template.id
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <Icon className={`w-6 h-6 mb-2 ${selectedTemplate === template.id ? 'text-primary' : 'text-text-secondary'}`} />
                    <div className={`font-medium mb-1 ${selectedTemplate === template.id ? 'text-primary' : 'text-text-primary'}`}>
                      {template.name}
                    </div>
                    <div className="text-xs text-text-secondary">{template.description}</div>
                  </button>
                )
              })}
            </div>

            <div className="bg-background rounded-xl p-4 mb-6">
              <div className="text-sm font-medium text-text-secondary mb-2">报告预览</div>
              <div id="report-content" className="bg-white rounded-lg p-4">
                {selectedTemplate === 'boss' && (
                  <div>
                    <div className="text-center mb-6 pb-4 border-b">
                      <div className="text-sm text-secondary mb-2">{reportData.generatedAt} | {reportData.generatedBy}</div>
                      <h1 className="text-xl font-bold text-text-primary">{reportData.projectName}</h1>
                      <div className="text-sm text-secondary mt-1">{reportData.trainingType} | {reportData.benefit.model}</div>
                    </div>
                    
                    <div className="bg-primary rounded-xl p-6 text-white text-center mb-6">
                      <div className="text-sm opacity-80 mb-2">投资回报率</div>
                      <div className="text-5xl font-bold">{formatPercent(reportData.roi.percentage)}</div>
                      <div className="text-sm mt-2">
                        净收益 {formatCurrency(reportData.roi.netBenefit)} | 回收期 {reportData.roi.paybackMonths}个月
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="border rounded-lg p-4">
                        <div className="text-sm text-secondary mb-2">成本投入</div>
                        <div className="text-2xl font-bold">{formatCurrency(reportData.cost.total)}</div>
                      </div>
                      <div className="border rounded-lg p-4">
                        <div className="text-sm text-secondary mb-2">年度收益</div>
                        <div className="text-2xl font-bold text-success">{formatCurrency(reportData.benefit.annual)}</div>
                      </div>
                    </div>

                    {reportData.industryBenchmark && (
                      <div className="border rounded-lg p-4 mb-6">
                        <div className="text-sm font-medium text-text-primary mb-2">🏆 行业对标</div>
                        <div className="text-sm text-secondary">
                          基准范围：{reportData.industryBenchmark.type} ({reportData.industryBenchmark.range})
                        </div>
                        <div className="text-sm mt-1">评价：{reportData.industryBenchmark.userPosition}</div>
                      </div>
                    )}

                    <div className="grid grid-cols-4 gap-2 mb-6">
                      {reportData.scenarios.slice(1, 4).map(scenario => (
                        <div key={scenario.name} className="border rounded-lg p-3 text-center">
                          <div className="text-xl mb-1">{scenario.emoji}</div>
                          <div className="text-xs text-secondary mb-1">{scenario.name}</div>
                          <div className="font-bold">{formatPercent(scenario.roi)}</div>
                        </div>
                      ))}
                    </div>

                    <div className="border rounded-lg p-4">
                      <div className="text-sm font-medium text-text-primary mb-3">价值曲线（12个月）</div>
                      <div className="grid grid-cols-4 gap-2 text-center">
                        {reportData.valueCurve.map(point => (
                          <div key={point.month} className="text-xs">
                            <div className="font-medium">{point.month}月</div>
                            <div className="text-secondary">{formatCurrency(point.monthly)}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {selectedTemplate === 'detailed' && (
                  <div>
                    <div className="text-center mb-6 pb-4 border-b">
                      <div className="text-sm text-secondary mb-2">{reportData.generatedAt} | {reportData.generatedBy}</div>
                      <h1 className="text-xl font-bold text-text-primary">{reportData.projectName}</h1>
                      <div className="text-sm text-secondary mt-1">培训ROI详细分析报告</div>
                    </div>

                    <div className="mb-6">
                      <h2 className="text-lg font-bold text-text-primary mb-4 border-b pb-2">一、项目背景</h2>
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>培训类型：{reportData.trainingType}</div>
                        <div>计算模型：{reportData.benefit.model}</div>
                        <div>核心指标：{reportData.metricName}</div>
                        <div>指标变化：{reportData.metricChange}</div>
                      </div>
                      <div className="border rounded-lg overflow-hidden">
                        <table className="table">
                          <thead>
                            <tr>
                              <th>成本项目</th>
                              <th className="text-right">金额</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr><td>课程开发费</td><td className="text-right">{formatCurrency(reportData.cost.breakdown.course)}</td></tr>
                            <tr><td>讲师费</td><td className="text-right">{formatCurrency(reportData.cost.breakdown.instructor)}</td></tr>
                            <tr><td>场地设备费</td><td className="text-right">{formatCurrency(reportData.cost.breakdown.venue)}</td></tr>
                            <tr><td>教材物料费</td><td className="text-right">{formatCurrency(reportData.cost.breakdown.material)}</td></tr>
                            <tr><td>学员工时成本</td><td className="text-right">{formatCurrency(reportData.cost.breakdown.labor)}</td></tr>
                            <tr><td>差旅交通费</td><td className="text-right">{formatCurrency(reportData.cost.breakdown.travel)}</td></tr>
                            <tr><td className="font-bold">总成本</td><td className="text-right font-bold">{formatCurrency(reportData.cost.total)}</td></tr>
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <div className="mb-6">
                      <h2 className="text-lg font-bold text-text-primary mb-4 border-b pb-2">二、ROI分析</h2>
                      <div className="grid grid-cols-3 gap-4 mb-4">
                        <div className="bg-primary rounded-lg p-4 text-white text-center">
                          <div className="text-sm opacity-80">ROI</div>
                          <div className="text-3xl font-bold">{formatPercent(reportData.roi.percentage)}</div>
                        </div>
                        <div className="border rounded-lg p-4 text-center">
                          <div className="text-sm text-secondary">净收益</div>
                          <div className="text-2xl font-bold text-success">{formatCurrency(reportData.roi.netBenefit)}</div>
                        </div>
                        <div className="border rounded-lg p-4 text-center">
                          <div className="text-sm text-secondary">回收期</div>
                          <div className="text-2xl font-bold">{reportData.roi.paybackMonths}个月</div>
                        </div>
                      </div>
                      {reportData.calculationSteps.length > 0 && (
                        <div className="border rounded-lg p-4">
                          <div className="text-sm font-medium text-text-primary mb-3">计算过程</div>
                          {reportData.calculationSteps.map((step, idx) => (
                            <div key={idx} className="mb-2 last:mb-0">
                              <div className="text-sm font-medium">{step.label}</div>
                              <div className="text-xs text-secondary font-mono">{step.formula}</div>
                              <div className="text-sm font-bold text-primary">{step.value}</div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="mb-6">
                      <h2 className="text-lg font-bold text-text-primary mb-4 border-b pb-2">三、长期价值预测</h2>
                      <div className="grid grid-cols-4 gap-3">
                        {reportData.valueCurve.map(point => (
                          <div key={point.month} className="border rounded-lg p-3 text-center">
                            <div className="font-bold text-primary">{point.month}月</div>
                            <div className="text-xs text-secondary mt-1">{point.phase}</div>
                            <div className="text-sm font-medium mt-2">{formatCurrency(point.monthly)}</div>
                            <div className="text-xs text-secondary">累计: {formatCurrency(point.cumulative)}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mb-6">
                      <h2 className="text-lg font-bold text-text-primary mb-4 border-b pb-2">四、情景分析</h2>
                      <div className="grid grid-cols-4 gap-3">
                        {reportData.scenarios.map(scenario => (
                          <div key={scenario.name} className="border rounded-lg p-3 text-center">
                            <div className="text-xl mb-1">{scenario.emoji}</div>
                            <div className="text-sm font-medium">{scenario.name}</div>
                            <div className="text-lg font-bold text-primary">{formatPercent(scenario.roi)}</div>
                            <div className="text-xs text-secondary">净收益: {formatCurrency(scenario.netBenefit)}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {reportData.industryBenchmark && (
                      <div className="mb-6">
                        <h2 className="text-lg font-bold text-text-primary mb-4 border-b pb-2">五、行业基准对比</h2>
                        <div className="border rounded-lg p-4">
                          <div className="grid grid-cols-2 gap-4 mb-4">
                            <div>
                              <div className="text-sm text-secondary">对标类型</div>
                              <div className="font-medium">{reportData.industryBenchmark.type}</div>
                            </div>
                            <div>
                              <div className="text-sm text-secondary">基准范围</div>
                              <div className="font-medium">{reportData.industryBenchmark.range}</div>
                            </div>
                            <div>
                              <div className="text-sm text-secondary">分位数</div>
                              <div className="font-medium">{reportData.industryBenchmark.percentile}%</div>
                            </div>
                            <div>
                              <div className="text-sm text-secondary">评级</div>
                              <div className="font-medium">{reportData.industryBenchmark.rating}</div>
                            </div>
                          </div>
                          <div className="text-sm text-secondary">
                            {reportData.industryBenchmark.userPosition}
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="border rounded-lg p-4 bg-amber-50">
                      <div className="text-sm font-medium text-amber-800 mb-2">数据说明</div>
                      <div className="text-xs text-amber-700">
                        行业基准数据来源于ATD、Phillips ROI Institute等研究机构，仅供参考。
                        实际ROI受多种因素影响，包括企业规模、培训质量、员工参与度等。
                      </div>
                    </div>
                  </div>
                )}

                {selectedTemplate === 'simple' && (
                  <div>
                    <div className="text-center mb-4">
                      <div className="text-xs text-secondary mb-1">{reportData.generatedAt}</div>
                      <h1 className="text-lg font-bold text-text-primary">{reportData.projectName}</h1>
                    </div>

                    <div className="bg-primary rounded-xl p-6 text-white text-center mb-4">
                      <div className="text-4xl font-bold mb-2">{formatPercent(reportData.roi.percentage)}</div>
                      <div className="text-sm opacity-80">投资回报率</div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="border rounded-lg p-3 text-center">
                        <div className="text-xs text-secondary">净收益</div>
                        <div className="text-lg font-bold text-success">{formatCurrency(reportData.roi.netBenefit)}</div>
                      </div>
                      <div className="border rounded-lg p-3 text-center">
                        <div className="text-xs text-secondary">回收期</div>
                        <div className="text-lg font-bold">{reportData.roi.paybackMonths}个月</div>
                      </div>
                    </div>

                    <div className="border rounded-lg p-3 mb-4">
                      <div className="text-xs text-secondary mb-2 text-center">价值曲线（12个月）</div>
                      <div className="flex justify-between text-xs">
                        {reportData.valueCurve.map(point => (
                          <div key={point.month} className="text-center">
                            <div className="font-medium">{point.month}月</div>
                            <div className="text-secondary">{formatCurrency(point.cumulative)}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="text-center text-sm text-secondary p-4 bg-background rounded-lg">
                      {reportData.roi.percentage >= 100 
                        ? `✓ 该培训项目投资回报率达${formatPercent(reportData.roi.percentage)}，预计${reportData.roi.paybackMonths}个月收回成本。`
                        : `该培训项目投资回报率为${formatPercent(reportData.roi.percentage)}，建议优化培训方案以提升效果。`
                      }
                    </div>

                    <div className="text-center text-xs text-secondary mt-4">
                      由{reportData.generatedBy}生成
                    </div>
                  </div>
                )}
              </div>
            </div>

            <button
              onClick={generateReportHTML}
              className="w-full py-3 bg-primary hover:bg-primary-hover text-white font-medium rounded-xl flex items-center justify-center gap-2 transition-colors"
            >
              <Download className="w-4 h-4" />
              生成并下载报告
            </button>
          </div>
        ) : (
          <div className="p-12 text-center">
            <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto mb-4" />
            <div className="text-lg font-medium text-text-primary">正在生成报告...</div>
            <div className="text-sm text-text-secondary mt-2">请稍候，报告生成需要几秒钟</div>
          </div>
        )}
      </div>
    </div>
  )
}