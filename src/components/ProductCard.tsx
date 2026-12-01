import React from 'react';
import { Shirt } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onSelect: (slug: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onSelect }) => {
  return (
    <article className="group flex flex-col">
      <a
        href={`#product/${product.slug}`}
        onClick={(e) => {
          e.preventDefault();
          onSelect(product.slug);
        }}
        className="block rounded-xl overflow-hidden bg-[#EAE2D6] border border-[#E9DDCF] transition-transform duration-200 group-hover:-translate-y-0.5"
      >
        <div className="aspect-[4/3] w-full relative overflow-hidden flex items-center justify-center">
          <img
            src={product.image}
            alt={`${product.name} — front and back view`}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              const fallback = e.currentTarget.nextElementSibling as HTMLElement | null;
              if (fallback) fallback.style.display = 'flex';
            }}
          />
          <div className="hidden flex-col items-center justify-center p-6 text-center text-[#590D22]/70">
            <Shirt className="w-8 h-8 mb-2" aria-hidden="true" />
            <span className="text-xs font-medium">{product.name}</span>
          </div>
        </div>
      </a>

      <div className="pt-3.5 flex flex-col flex-1">
        <div className="flex items-center gap-2 text-xs text-[#665559]">
          <span>No. {product.number}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{product.colourway}</span>
        </div>

        <div className="mt-1 flex items-baseline justify-between gap-3">
          <h3 className="font-sans text-base font-semibold text-[#24171A] group-hover:text-[#590D22] transition-colors">
            <a
              href={`#product/${product.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onSelect(product.slug);
              }}
            >
              {product.name}
            </a>
          </h3>
          <span className="text-[15px] font-semibold text-[#590D22] tabular-nums shrink-0">
            £{product.price}
          </span>
        </div>

        <p className="mt-1 text-sm text-[#665559] line-clamp-1">“{product.quote}”</p>
      </div>
    </article>
  );
};
