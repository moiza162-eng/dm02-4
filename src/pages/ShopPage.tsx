import React from 'react';
import { PRODUCTS } from '../data/products';
import { CategoryFilter } from '../types';
import { ProductCard } from '../components/ProductCard';

interface ShopPageProps {
  searchQuery: string;
  selectedCategory: CategoryFilter;
  onCategoryChange: (category: CategoryFilter) => void;
  onClearSearch: () => void;
  onSelectProduct: (slug: string) => void;
}

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Café & Food',
  'Transit & Travel',
  'Music & Night',
  'Icebreakers',
];

export const ShopPage: React.FC<ShopPageProps> = ({
  searchQuery,
  selectedCategory,
  onCategoryChange,
  onClearSearch,
  onSelectProduct,
}) => {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory =
      selectedCategory === 'All' || product.category === selectedCategory;
    const matchesQuery =
      normalizedQuery === '' ||
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.quote.toLowerCase().includes(normalizedQuery) ||
      product.colourway.toLowerCase().includes(normalizedQuery) ||
      product.category.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });

  return (
    <section className="py-12 sm:py-16 bg-[#FFFCF7]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pb-8 border-b border-[#E9DDCF]">
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#590D22]">
            Shop all tees
          </h1>
          <p className="mt-2 text-base text-[#665559] max-w-2xl">
            Sixteen heavyweight graphic tees. Each product photograph shows both the front chest
            mark and the full back conversation prompt.
          </p>

          <div className="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F4EDE3] rounded-lg border border-[#E9DDCF] self-start"
              role="tablist"
              aria-label="Filter tees by theme"
            >
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onCategoryChange(category)}
                    className={`px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                      isActive
                        ? 'bg-[#590D22] text-[#FFFCF7]'
                        : 'text-[#590D22]/80 hover:text-[#590D22] hover:bg-[#E9DDCF]/50'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3 text-sm text-[#665559] tabular-nums">
              <span>
                Showing {filteredProducts.length} of {PRODUCTS.length} tees
              </span>
              {normalizedQuery !== '' && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Search: “{searchQuery}”</span>
                  <button
                    type="button"
                    onClick={onClearSearch}
                    className="text-[#590D22] font-medium hover:underline underline-offset-4"
                  >
                    Clear
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center max-w-md mx-auto">
            <h2 className="font-display text-2xl font-semibold text-[#24171A]">
              No tees matched your filter
            </h2>
            <p className="mt-2 text-sm text-[#665559]">
              Try another keyword or reset your filters to view all 16 Motto designs.
            </p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('All');
                onClearSearch();
              }}
              className="mt-6 px-5 py-2.5 rounded-lg text-sm font-medium bg-[#590D22] text-[#FFFCF7] hover:bg-[#440819] transition-colors"
            >
              Show all 16 tees
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onSelectProduct}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
