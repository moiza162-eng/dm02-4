import React from 'react';
import { RouteName } from '../types';

interface FooterProps {
  onNavigate: (route: RouteName) => void;
  onOpenCookies: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenCookies }) => {
  return (
    <footer className="bg-[#590D22] text-[#FFFCF7] border-t border-[#440819]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8 pb-8 border-b border-[#FFFCF7]/15">
          <div>
            <div className="font-display text-2xl font-bold tracking-tight text-[#FFFCF7]">
              Motto
            </div>
            <p className="mt-1 text-sm text-[#E9DDCF]">You were saying?</p>
          </div>

          <nav
            className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm"
            aria-label="Footer navigation"
          >
            <a
              href="#shop"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('shop');
              }}
              className="text-[#FFFCF7]/90 hover:text-[#FFFCF7] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
            >
              Shop
            </a>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('about');
              }}
              className="text-[#FFFCF7]/90 hover:text-[#FFFCF7] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
            >
              About
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="text-[#FFFCF7]/90 hover:text-[#FFFCF7] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
            >
              Contact
            </a>
            <a
              href="#policies"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('policies');
              }}
              className="text-[#FFFCF7]/90 hover:text-[#FFFCF7] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
            >
              Policies
            </a>
            <button
              id="cookie-settings"
              type="button"
              onClick={onOpenCookies}
              className="text-[#E9DDCF] hover:text-[#FFFCF7] hover:underline underline-offset-4 transition-colors whitespace-nowrap cursor-pointer"
            >
              Cookie settings
            </button>
          </nav>
        </div>

        <div className="pt-6 text-xs text-[#E9DDCF]/90">
          © Motto · A fictional UK apparel brand · Demo website only. No orders or checkout.
        </div>
      </div>
    </footer>
  );
};
