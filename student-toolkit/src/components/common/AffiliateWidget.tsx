import React, { useState } from 'react';
import { AffiliateProduct } from '../../types';
import { Star, ExternalLink, Tag, ShieldCheck, Check } from 'lucide-react';

interface AffiliateWidgetProps {
  product: AffiliateProduct;
  layout?: 'card' | 'banner' | 'compact';
}

export const AffiliateWidget: React.FC<AffiliateWidgetProps> = ({
  product,
  layout = 'card',
}) => {
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopyCode = (e: React.MouseEvent) => {
    e.preventDefault();
    if (product.discountCode) {
      navigator.clipboard.writeText(product.discountCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  if (layout === 'compact') {
    return (
      <a
        href={product.affiliateUrl}
        target="_blank"
        rel="noopener noreferrer group"
        className="block p-3 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl hover:border-blue-500 transition-all"
      >
        <div className="flex items-center gap-3">
          <img
            src={product.imageUrl}
            alt={product.title}
            className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate group-hover:text-blue-600 transition-colors">
                {product.title}
              </h4>
              {product.badge && (
                <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded">
                  {product.badge}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">{product.price}</span>
              <span>•</span>
              <span className="flex items-center gap-0.5 text-amber-500 font-medium">
                <Star className="w-3 h-3 fill-amber-500" /> {product.rating}
              </span>
            </div>
          </div>
          <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors flex-shrink-0" />
        </div>
      </a>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
      <div>
        <div className="relative h-44 overflow-hidden bg-slate-100 dark:bg-slate-800">
          <img
            src={product.imageUrl}
            alt={product.title}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
          {product.badge && (
            <div className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur-md text-amber-400 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider border border-amber-500/30">
              {product.badge}
            </div>
          )}
          <div className="absolute bottom-3 right-3 bg-slate-900/80 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded-lg">
            {product.price}
          </div>
        </div>

        <div className="p-5 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span className="font-semibold uppercase tracking-wider text-[10px] text-blue-600 dark:text-blue-400">
              {product.vendorName}
            </span>
            <div className="flex items-center gap-1 font-medium text-amber-500">
              <Star className="w-3.5 h-3.5 fill-amber-500" />
              <span>{product.rating}</span>
              <span className="text-slate-400 text-[10px]">({product.reviewsCount.toLocaleString()})</span>
            </div>
          </div>

          <h3 className="font-bold text-slate-900 dark:text-white text-base line-clamp-1">
            {product.title}
          </h3>

          <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
            {product.description}
          </p>

          {product.discountCode && (
            <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 rounded-xl flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 text-emerald-800 dark:text-emerald-300 font-medium">
                <Tag className="w-3.5 h-3.5 text-emerald-600" /> Code: <span className="font-mono font-bold uppercase">{product.discountCode}</span>
              </div>
              <button
                onClick={handleCopyCode}
                className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1"
              >
                {copiedCode ? <><Check className="w-3 h-3" /> Copied!</> : 'Copy'}
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="p-5 pt-0 space-y-2">
        <a
          href={product.affiliateUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2 shadow-sm"
        >
          <span>Claim Student Deal</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>

        <div className="flex items-center justify-center gap-1 text-[10px] text-slate-400 dark:text-slate-500">
          <ShieldCheck className="w-3 h-3 text-emerald-500" /> Verified Student Partner Deal
        </div>
      </div>
    </div>
  );
};
