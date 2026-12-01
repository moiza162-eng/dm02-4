import React from 'react';

interface PoliciesPageProps {
  optionalCookies: boolean;
  onOpenCookies: () => void;
}

export const PoliciesPage: React.FC<PoliciesPageProps> = ({
  optionalCookies,
  onOpenCookies,
}) => {
  return (
    <section className="py-12 sm:py-16 bg-[#FFFCF7]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pb-8 border-b border-[#E9DDCF]">
          <p className="text-sm font-medium text-[#590D22]">Policies</p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#24171A]">
            Storefront &amp; demo policies
          </h1>
          <p className="mt-2.5 text-base text-[#665559]">
            Sample policies and transparency notices for the Motto UK apparel prototype.
          </p>
        </div>

        <div className="divide-y divide-[#E9DDCF]">
          <article className="py-8 space-y-2.5">
            <h2 className="font-display text-xl font-semibold text-[#590D22]">
              1. Demo storefront notice
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#24171A]/85">
              Motto (“You were saying?”) is a fictional UK apparel brand created as a storefront
              prototype. Prices, garment specifications, bag totals, and contact interactions are
              for preview purposes only. No real orders, payments, or personal data are processed
              or collected.
            </p>
          </article>

          <article className="py-8 space-y-2.5">
            <h2 className="font-display text-xl font-semibold text-[#590D22]">
              2. Sample UK &amp; international shipping
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#24171A]/85">
              In a live Motto store, UK orders would dispatch within 2 working days via tracked
              courier (2–3 working days delivery). International orders to Europe and North America
              typically arrive within 5–8 working days.
            </p>
          </article>

          <article className="py-8 space-y-2.5">
            <h2 className="font-display text-xl font-semibold text-[#590D22]">
              3. Sample returns &amp; exchanges
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#24171A]/85">
              Unworn, unwashed garments with original tags would be eligible for a free UK size
              exchange or full refund within 30 days of delivery.
            </p>
          </article>

          <article className="py-8 space-y-3">
            <h2 className="font-display text-xl font-semibold text-[#590D22]">
              4. Privacy &amp; cookie preferences
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#24171A]/85">
              This demo website does not run third-party analytics, advertising pixels, or tracking
              scripts. Optional cookies are off by default, and changing your preference only
              updates the local preview state during your visit.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-4">
              <span className="text-sm font-medium text-[#590D22]">
                Current status: Optional cookies {optionalCookies ? 'on' : 'off'}
              </span>
              <button
                type="button"
                onClick={onOpenCookies}
                className="px-4 py-2 rounded-lg text-sm font-medium border border-[#590D22] text-[#590D22] hover:bg-[#F4EDE3] transition-colors"
              >
                Manage cookie preferences
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
