import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND_LOGOS } from '../data/products';
import { RouteName } from '../types';

interface AboutPageProps {
  onNavigate: (route: RouteName) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#FFFCF7]">
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pb-14 border-b border-[#E9DDCF]">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-sm font-medium text-[#590D22]">About Us</p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#24171A] leading-tight">
              You were saying?
            </h1>
            <p className="text-base sm:text-lg text-[#665559] leading-relaxed">
              Motto is a fictional UK apparel brand built around a simple premise: a t-shirt can do
              the opening line for you. Every piece pairs an understated chest mark on the front
              with an honest, low-stakes question across the back.
            </p>
            <p className="text-base text-[#24171A]/85 leading-relaxed">
              Whether it is asking for a dog photo in the park, trading crisps on a cross-country
              train, or arguing over the best local spot to eat, the graphics are designed for the
              everyday detours where real conversations actually begin.
            </p>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-sm aspect-square rounded-xl bg-[#F4EDE3] border border-[#E9DDCF] p-6 flex items-center justify-center">
              <img
                src={BRAND_LOGOS.darkCherryTransparent}
                alt="Motto dark cherry wordmark"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>

        <div className="py-14 grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-[#E9DDCF]">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#590D22]">01. The Weight</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#665559]">
              Sampled on 280gsm combed organic jersey with a relaxed boxy silhouette, dropped
              shoulders, and a dense rib-knit neckline that holds its shape wash after wash.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold text-[#590D22]">02. The Print</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#665559]">
              Paired Playfair Display serif typography with fine-line spot illustrations, printed
              with water-based inks so every back graphic feels soft against the cotton.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold text-[#590D22]">03. The Palette</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#665559]">
              Sixteen garment-dyed and classic solid colourways anchored by Motto’s house tones:
              dark cherry, warm oat, and unbleached off-white.
            </p>
          </div>
        </div>

        <div className="pt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#24171A]">
              Explore the 16-piece collection
            </h2>
            <p className="mt-1 text-sm text-[#665559]">
              Front and back views available for every tee in the catalogue.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-medium bg-[#590D22] text-[#FFFCF7] hover:bg-[#440819] transition-colors self-start sm:self-auto"
          >
            <span>Go to Shop</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
};
