import {Link} from 'react-router-dom';
import type {BreadcrumbItem} from '../lib/seo';

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  dark?: boolean;
}

export default function Breadcrumbs({items, dark = false}: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol
        className={`flex flex-wrap items-center gap-2 text-xs ${
          dark ? 'text-slate-300' : 'text-slate-500'
        }`}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.url} className="flex items-center gap-2">
              {idx > 0 && <span aria-hidden="true">/</span>}
              {isLast ? (
                <span className={dark ? 'text-white font-medium' : 'text-[#0B1B2B] font-medium'}>
                  {item.name}
                </span>
              ) : (
                <Link
                  to={item.url}
                  className={
                    dark
                      ? 'hover:text-white transition-colors'
                      : 'hover:text-[#0B1B2B] transition-colors'
                  }
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
