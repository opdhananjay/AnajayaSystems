import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

/**
 * Visible breadcrumb trail. Pass the same array to <Seo breadcrumbs>
 * so the BreadcrumbList structured data matches what visitors see.
 * items: [{ name, path }] — the last item is the current page.
 */
const Breadcrumbs = ({ items, className = '' }) => (
  <nav aria-label="Breadcrumb" className={className}>
    <ol className="flex flex-wrap items-center gap-1.5 text-sm text-ink-500">
      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        return (
          <li key={item.path} className="flex items-center gap-1.5">
            {isLast ? (
              <span aria-current="page" className="font-medium text-ink-800">{item.name}</span>
            ) : (
              <>
                <Link to={item.path} className="hover:text-ink-900 hover:underline underline-offset-4">
                  {item.name}
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-ink-400" aria-hidden="true" />
              </>
            )}
          </li>
        );
      })}
    </ol>
  </nav>
);

export default Breadcrumbs;
