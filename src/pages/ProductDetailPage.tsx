import React, { useEffect, useState } from 'react';
import { ArrowLeft, Check, Ruler, ShoppingBag } from 'lucide-react';
import { GARMENT_SPECS, PRODUCTS, SIZES, SIZE_CHART } from '../data/products';
import { Product, Size } from '../types';
import { ProductCard } from '../components/ProductCard';

interface ProductDetailPageProps {
  product: Product;
  onAddToCart: (product: Product, size: Size) => void;
  onOpenCart: () => void;
  onBackToShop: () => void;
  onSelectProduct: (slug: string) => void;
}

type GalleryView = 'both' | 'front' | 'back';

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  onAddToCart,
  onOpenCart,
  onBackToShop,
  onSelectProduct,
}) => {
  const [selectedSize, setSelectedSize] = useState<Size>('M');
  const [galleryView, setGalleryView] = useState<GalleryView>('both');
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setGalleryView('both');
    setJustAdded(false);
  }, [product.id]);

  const handleAdd = () => {
    onAddToCart(product, selectedSize);
    setJustAdded(true);
  };

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  const imageTransformClass =
    galleryView === 'both'
      ? 'scale-100 translate-x-0'
      : galleryView === 'front'
      ? 'scale-[1.75] translate-x-[23%]'
      : 'scale-[1.75] -translate-x-[23%]';

  return (
    <div className="bg-[#FFFCF7]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <button
          type="button"
          onClick={onBackToShop}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#590D22] hover:underline underline-offset-4 mb-8"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to shop</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-xl overflow-hidden bg-[#EAE2D6] border border-[#E9DDCF] aspect-[4/3] w-full flex items-center justify-center relative">
              <img
                src={product.image}
                alt={`${product.name} — ${galleryView} view`}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-contain transition-transform duration-300 ease-out ${imageTransformClass}`}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#F4EDE3] border border-[#E9DDCF]"
                role="group"
                aria-label="Tee view selector"
              >
                {(
                  [
                    { key: 'both', label: 'Front & Back' },
                    { key: 'front', label: 'Front Mark' },
                    { key: 'back', label: 'Back Graphic' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setGalleryView(tab.key)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                      galleryView === tab.key
                        ? 'bg-[#590D22] text-[#FFFCF7]'
                        : 'text-[#590D22] hover:bg-[#E9DDCF]/60'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <span className="text-xs text-[#665559]">
                No. {product.number} · {product.category}
              </span>
            </div>
          </div>

          {/* Right Purchase Module */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div className="border-b border-[#E9DDCF] pb-5">
              <div className="text-xs text-[#665559]">
                No. {product.number} · {product.colourway}
              </div>
              <div className="mt-1.5 flex items-baseline justify-between gap-4">
                <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#24171A]">
                  {product.name}
                </h1>
                <span className="text-2xl font-semibold text-[#590D22] tabular-nums shrink-0">
                  £{product.price}
                </span>
              </div>
              <p className="mt-2 font-display italic text-lg text-[#590D22]">
                “{product.quote}”
              </p>
            </div>

            <p className="text-sm sm:text-base text-[#24171A]/85 leading-relaxed">
              {product.description}
            </p>

            {/* Size Selector */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[#24171A]">
                  Select size: <span className="text-[#590D22] font-semibold">{selectedSize}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setShowSizeGuide((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#590D22] hover:underline underline-offset-4"
                >
                  <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{showSizeGuide ? 'Hide size guide' : 'Size guide'}</span>
                </button>
              </div>

              <div className="grid grid-cols-5 gap-2" role="radiogroup" aria-label="Select size">
                {SIZES.map((size) => {
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => {
                        setSelectedSize(size);
                        setJustAdded(false);
                      }}
                      className={`py-2.5 rounded-lg text-sm font-medium border transition-colors ${
                        isSelected
                          ? 'bg-[#590D22] text-[#FFFCF7] border-[#590D22]'
                          : 'bg-[#FFFCF7] text-[#24171A] border-[#E9DDCF] hover:border-[#590D22]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>

              {showSizeGuide && (
                <div className="rounded-lg border border-[#E9DDCF] bg-[#F4EDE3]/60 p-4 text-xs">
                  <p className="font-medium text-[#590D22] mb-2">
                    Relaxed boxy fit (garment flat measurements)
                  </p>
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#E9DDCF] text-[#665559]">
                        <th className="py-1.5 font-medium">Size</th>
                        <th className="py-1.5 font-medium">Chest</th>
                        <th className="py-1.5 font-medium">Length</th>
                        <th className="py-1.5 font-medium">Sleeve</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E9DDCF]/70 tabular-nums text-[#24171A]">
                      {SIZE_CHART.map((row) => (
                        <tr key={row.size}>
                          <td className="py-1.5 font-medium">{row.size}</td>
                          <td className="py-1.5">{row.chest}</td>
                          <td className="py-1.5">{row.length}</td>
                          <td className="py-1.5">{row.sleeve}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Add to Bag CTA */}
            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={handleAdd}
                className="w-full py-3.5 px-6 rounded-lg text-sm font-medium bg-[#590D22] text-[#FFFCF7] hover:bg-[#440819] transition-colors inline-flex items-center justify-center gap-2 min-h-[48px]"
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Added size {selectedSize} to your bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                    <span>Add to bag — £{product.price}</span>
                  </>
                )}
              </button>

              {justAdded && (
                <button
                  type="button"
                  onClick={onOpenCart}
                  className="w-full py-2.5 px-4 rounded-lg text-sm font-medium border border-[#590D22] text-[#590D22] hover:bg-[#F4EDE3] transition-colors"
                >
                  Open your bag
                </button>
              )}

              <p className="text-xs text-[#665559]">
                Demo storefront only — sample pricing & specifications. No checkout or payment is
                collected.
              </p>
            </div>

            {/* Specifications */}
            <div className="border-t border-[#E9DDCF] pt-5">
              <h2 className="font-sans text-sm font-semibold text-[#24171A]">
                Garment specifications
              </h2>
              <ul className="mt-2.5 space-y-1.5 text-sm text-[#665559]">
                {GARMENT_SPECS.map((spec) => (
                  <li key={spec} className="flex items-start gap-2">
                    <span className="text-[#590D22]" aria-hidden="true">
                      ·
                    </span>
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Related Tees */}
        <section className="mt-20 pt-12 border-t border-[#E9DDCF]">
          <h2 className="font-display text-2xl font-semibold text-[#24171A]">
            More from Motto
          </h2>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {related.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                onSelect={onSelectProduct}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
