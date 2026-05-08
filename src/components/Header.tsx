import { Calculator, Home, FolderOpen, FileText, Settings, Download } from 'lucide-react'

const navItems = [
  { id: 'home', label: '首页', icon: Home },
  { id: 'projects', label: '我的项目', icon: FolderOpen },
  { id: 'reports', label: '报告中心', icon: FileText },
  { id: 'settings', label: '设置', icon: Settings }
]

interface HeaderProps {
  onGenerateReport?: () => void
}

export default function Header({ onGenerateReport }: HeaderProps) {
  return (
    <header className="bg-card shadow-sm border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <Calculator className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-text-primary">培训ROI计算器</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    item.id === 'home'
                      ? 'bg-primary text-white'
                      : 'text-text-secondary hover:bg-background hover:text-text-primary'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              )
            })}
            
            {onGenerateReport && (
              <button
                onClick={onGenerateReport}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-accent hover:bg-accent-hover text-white transition-colors ml-2"
              >
                <Download className="w-4 h-4" />
                生成报告
              </button>
            )}
          </nav>
        </div>
      </div>
    </header>
  )
}