import React, { useState } from 'react'
import productsData from './data/products.json'
import Product from './components/Product'
import CategoryFilter from './components/CategoryFilter'

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', ...new Set(productsData.map((p) => p.category))]

  const filteredProducts =
    selectedCategory === 'All'
      ? productsData
      : productsData.filter((p) => p.category === selectedCategory)

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-6">Product Store</h1>
      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />
      <Product products={filteredProducts} />
    </div>
  )
}

export default App
