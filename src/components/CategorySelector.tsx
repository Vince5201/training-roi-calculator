import { trainingCategories } from '@/data/trainingCategories'
import { useStore } from '../store/useStore'

export default function CategorySelector() {
  const { selectedCategory, selectedSubcategory, setSelectedCategory, setSelectedSubcategory } = useStore()
  const currentCategory = trainingCategories.find((cat) => cat.id === selectedCategory)

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-text-primary">培训分类选择</h3>
      
      <div>
        <label className="block text-sm font-medium text-text-secondary mb-2">
          培训大类
        </label>
        <select
          value={selectedCategory}
          onChange={(e) => {
            setSelectedCategory(e.target.value)
            setSelectedSubcategory('')
          }}
          className="w-full px-4 py-3 border border-border rounded-xl focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all bg-card"
        >
          <option value="">请选择培训大类</option>
          {trainingCategories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      {currentCategory && (
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            培训子类
          </label>
          <select
            value={selectedSubcategory}
            onChange={(e) => setSelectedSubcategory(e.target.value)}
            className="w-full px-4 py-3 border border-border rounded-xl focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all bg-card"
          >
            <option value="">请选择培训子类</option>
            {currentCategory.subcategories.map((sub) => (
              <option key={sub} value={sub}>
                {sub}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  )
}