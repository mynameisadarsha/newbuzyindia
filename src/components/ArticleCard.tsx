import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Newspaper } from 'lucide-react';
import { resolveCoverImage } from '../assets/media';
import { CATEGORY_META, type ArticleRecord } from '../types/news';

interface ArticleImageProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
}

export function ArticleImage({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  className = '',
}: ArticleImageProps) {
  const resolvedSrc = resolveCoverImage(src);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [resolvedSrc]);

  if (!resolvedSrc || failed) {
    return (
      <div
        className={`${aspectClass} ${className} bg-gradient-to-br from-[#edeae3] to-[#dcd7cd] flex flex-col items-center justify-center p-6 text-center`}
      >
        <Newspaper size={28} className="text-[#6f6b64] mb-2" />
        <p className="font-serif text-sm font-medium text-[#52524e] line-clamp-2 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <div className={`${aspectClass} ${className} overflow-hidden bg-[#edeae3]`}>
      <img
        src={resolvedSrc}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
    </div>
  );
}

interface ArticleCardProps {
  article: ArticleRecord;
  variant?: 'default' | 'compact';
}

export default function ArticleCard({ article, variant = 'default' }: ArticleCardProps) {
  const cat = CATEGORY_META[article.category];

  if (variant === 'compact') {
    return (
      <article className="py-4 border-b border-[#e5e2dc] last:border-b-0">
        <Link to={`/article/${article.slug}`} className="group block">
          <div className="flex items-center gap-2 text-xs text-[#6f6b64] mb-1.5">
            <span className={`font-semibold ${cat.accentTextClass}`}>{cat.shortLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{article.publishedDateLabel}</span>
          </div>
          <h3 className="font-serif text-base font-semibold leading-snug text-[#141413] group-hover:text-[#1e3a8a] transition-colors mb-1.5">
            {article.title}
          </h3>
          <div className="text-xs text-[#6f6b64]">
            <span className="font-mono tabular-nums">{article.readTimeMinutes} min read</span>
          </div>
        </Link>
      </article>
    );
  }

  return (
    <article className="group bg-white border border-[#e5e2dc] rounded-lg overflow-hidden flex flex-col justify-between transition-colors hover:border-[#c8c3b8]">
      <div>
        <Link to={`/article/${article.slug}`} className="block">
          <ArticleImage src={article.coverImage} alt={article.title} aspectClass="aspect-[4/3]" />
        </Link>
        <div className="p-5">
          <div className="flex items-center gap-2 text-xs text-[#6f6b64] mb-2">
            <span className={`font-semibold ${cat.accentTextClass}`}>{cat.label}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{article.publishedDateLabel}</span>
          </div>

          <Link to={`/article/${article.slug}`}>
            <h3 className="font-serif text-xl font-bold leading-snug text-[#141413] group-hover:text-[#1e3a8a] transition-colors mb-2.5">
              {article.title}
            </h3>
          </Link>

          <p className="text-sm text-[#52524e] leading-relaxed line-clamp-3">
            {article.excerpt}
          </p>
        </div>
      </div>

      <div className="px-5 py-3.5 border-t border-[#f0ede6] flex items-center justify-between text-xs text-[#6f6b64]">
        <span className="font-mono tabular-nums whitespace-nowrap shrink-0">
          {article.readTimeMinutes} min read
        </span>
        <Link
          to={`/article/${article.slug}`}
          className="font-semibold text-[#1e3a8a] hover:underline underline-offset-4 whitespace-nowrap"
        >
          Read story →
        </Link>
      </div>
    </article>
  );
}
