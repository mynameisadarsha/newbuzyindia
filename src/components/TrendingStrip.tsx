import { Link } from 'react-router-dom';
import type { ArticleRecord } from '../types/news';

interface TrendingStripProps {
  articles: ArticleRecord[];
}

export default function TrendingStrip({ articles }: TrendingStripProps) {
  const trending = articles.filter((a) => a.isTrending).slice(0, 3);
  if (trending.length === 0) return null;

  return (
    <div className="bg-white border-b border-[#e5e2dc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center gap-4 overflow-x-auto">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#1e3a8a] shrink-0 whitespace-nowrap">
          Top Headlines
        </span>
        <span aria-hidden="true" className="text-[#d6d2c9] shrink-0">|</span>
        <div className="flex items-center gap-5 min-w-0">
          {trending.map((item, idx) => (
            <span key={item.id} className="inline-flex items-center gap-5 shrink-0">
              <Link
                to={`/article/${item.slug}`}
                className="text-xs sm:text-sm font-medium text-[#141413] hover:text-[#1e3a8a] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
              >
                {item.title}
              </Link>
              {idx < trending.length - 1 && (
                <span aria-hidden="true" className="text-[#d6d2c9]">·</span>
              )}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
