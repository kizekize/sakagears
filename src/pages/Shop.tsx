import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Grid3X3, List, SlidersHorizontal, X } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { products, categories } from '@/data/products';
import { formatPrice } from '@/lib/formatPrice';

const sortOptions = ['Featured', 'Price: Low-High', 'Price: High-Low', 'Newest', 'Top Rated'];

const Shop = () => {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || '';
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState('Featured');
  const [gridView, setGridView] = useState(true);
  const [priceRange, setPriceRange] = useState([0, 2000000]);
  const [showFilters, setShowFilters] = useState(false);

  let filtered = selectedCategory ? products.filter(p => p.category === selectedCategory) : products;

  filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

  if (sortBy === 'Price: Low-High') filtered = [...filtered].sort((a, b) => a.price - b.price);
  else if (sortBy === 'Price: High-Low') filtered = [...filtered].sort((a, b) => b.price - a.price);
  else if (sortBy === 'Top Rated') filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-[72px]">
        <div className="container py-10">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h1 className="font-heading font-bold text-3xl text-foreground">
                {selectedCategory || 'All Products'}
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Showing {filtered.length} of {products.length} products
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => setShowFilters(!showFilters)} className="lg:hidden btn-outline-gaming px-3 py-2 rounded-lg text-sm flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4" /> Filters
              </button>
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className="input-gaming px-3 py-2 rounded-lg text-sm"
              >
                {sortOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
              <button onClick={() => setGridView(true)} className={`p-2 rounded ${gridView ? 'text-primary' : 'text-muted-foreground'}`}><Grid3X3 className="w-5 h-5" /></button>
              <button onClick={() => setGridView(false)} className={`p-2 rounded ${!gridView ? 'text-primary' : 'text-muted-foreground'}`}><List className="w-5 h-5" /></button>
            </div>
          </div>

          {/* Active filters */}
          {selectedCategory && (
            <div className="flex gap-2 mb-6">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/20 text-sm text-primary">
                {selectedCategory}
                <button onClick={() => setSelectedCategory('')}><X className="w-3 h-3" /></button>
              </span>
            </div>
          )}

          <div className="flex gap-8">
            {/* Sidebar */}
            <aside className={`${showFilters ? 'block' : 'hidden'} lg:block w-full lg:w-[260px] shrink-0`}>
              <div className="glass-card rounded-xl p-6 sticky top-[92px]">
                <h3 className="font-heading font-semibold text-foreground mb-4">Filters</h3>

                {/* Categories */}
                <div className="mb-6">
                  <h4 className="text-sm font-medium text-muted-foreground mb-3">Category</h4>
                  <div className="space-y-2">
                    <button
                      onClick={() => setSelectedCategory('')}
                      className={`block w-full text-left text-sm px-3 py-2 rounded-lg transition-colors ${!selectedCategory ? 'bg-primary/20 text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                    >
                      All
                    </button>
                    {categories.map(cat => (
                      <button
                        key={cat.name}
                        onClick={() => setSelectedCategory(cat.name)}
                        className={`block w-full text-left text-sm px-3 py-2 rounded-lg transition-colors ${selectedCategory === cat.name ? 'bg-primary/20 text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                      >
                        {cat.name} <span className="text-xs">({cat.count})</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="mb-6">
                  <h4 className="text-sm font-medium text-muted-foreground mb-3">Price Range</h4>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="font-mono-price">{formatPrice(priceRange[0])}</span>
                    <span>—</span>
                    <span className="font-mono-price">{formatPrice(priceRange[1])}</span>
                  </div>
                  <input
                    type="range"
                    min={0} max={2000000} step={10000} value={priceRange[1]}
                    onChange={e => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full mt-2 accent-primary"
                  />
                </div>

                <button onClick={() => { setSelectedCategory(''); setPriceRange([0, 2000000]); }} className="text-sm text-hot hover:underline">
                  Clear Filters
                </button>
              </div>
            </aside>

            {/* Product Grid */}
            <div className="flex-1">
              <div className={gridView ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6' : 'space-y-4'}>
                {filtered.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
              {filtered.length === 0 && (
                <div className="text-center py-20">
                  <p className="text-muted-foreground text-lg">No products found.</p>
                  <button onClick={() => { setSelectedCategory(''); setPriceRange([0, 2000000]); }} className="mt-4 text-primary hover:underline">Clear filters</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Shop;
