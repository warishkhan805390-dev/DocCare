import { Check, ShoppingBag, X } from 'lucide-react';
import { CARE_PACKAGES, HealthArticle, Product } from '../data/healthcareData';

interface ArticleModalProps {
  article: HealthArticle | null;
  onClose: () => void;
  onBookConsult: () => void;
}

export function ArticleModal({ article, onClose, onBookConsult }: ArticleModalProps) {
  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/50 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
    >
      <div className="bg-white w-full sm:max-w-2xl sm:rounded-2xl rounded-t-2xl border border-slate-200 shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white z-10 flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div className="text-xs font-medium text-slate-500 flex items-center gap-2">
            <span className="text-[#1B6CE5] font-semibold">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedDate}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-100">
            <img
              src={article.image}
              alt={article.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <h2 id="article-modal-title" className="text-2xl font-bold text-slate-900 leading-snug">
            {article.title}
          </h2>
          <p className="text-sm font-medium text-slate-500">Reviewed by {article.author}</p>
          <div className="space-y-4 text-slate-700 text-base leading-relaxed">
            {article.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-sm text-slate-600">Have questions about your symptoms?</p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookConsult();
              }}
              className="px-5 py-2.5 rounded-lg bg-[#1B6CE5] hover:bg-[#1557BD] text-white font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              Talk to a Doctor
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/50 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div className="bg-white w-full sm:max-w-xl sm:rounded-2xl rounded-t-2xl border border-slate-200 shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <span className="text-xs font-semibold text-slate-500">{product.category}</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
          <div className="aspect-square rounded-xl bg-slate-100 overflow-hidden border border-slate-200/70">
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-4">
            <div>
              <h2 id="product-modal-title" className="text-xl font-bold text-slate-900">
                {product.name}
              </h2>
              <p className="text-xs text-slate-500 mt-1">{product.packSize}</p>
            </div>
            <div className="flex items-baseline gap-2.5">
              <span className="text-2xl font-bold text-slate-900 tabular-nums">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-slate-400 line-through tabular-nums">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">{product.description}</p>
            <button
              type="button"
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-lg bg-[#1B6CE5] hover:bg-[#1557BD] text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add to Bag</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface PackagesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPlan: () => void;
}

export function PackagesModal({ isOpen, onClose, onSelectPlan }: PackagesModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/50 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="packages-modal-title"
    >
      <div className="bg-white w-full sm:max-w-4xl sm:rounded-2xl rounded-t-2xl border border-slate-200 shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white z-10 flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div>
            <h2 id="packages-modal-title" className="text-lg font-bold text-slate-900">
              Affordable Health Care Packages
            </h2>
            <p className="text-xs text-slate-500">Transparent plans with zero hidden clinic fees</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close packages"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-5">
          {CARE_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-xl p-5 flex flex-col justify-between border ${
                pkg.recommended
                  ? 'border-[#1B6CE5] bg-blue-50/40'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <div className="space-y-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900">{pkg.name}</h3>
                  <p className="text-xs text-slate-500 mt-1">{pkg.billing}</p>
                </div>
                <div className="text-3xl font-extrabold text-slate-900 tabular-nums">
                  ${pkg.price}
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{pkg.summary}</p>
                <ul className="space-y-2.5 pt-2 border-t border-slate-200/80">
                  {pkg.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-xs text-slate-700">
                      <Check className="w-4 h-4 text-[#1B6CE5] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onSelectPlan();
                }}
                className={`mt-6 w-full py-2.5 px-4 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  pkg.recommended
                    ? 'bg-[#1B6CE5] hover:bg-[#1557BD] text-white'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-900'
                }`}
              >
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
