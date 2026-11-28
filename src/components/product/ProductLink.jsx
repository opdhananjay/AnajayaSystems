import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { getProductLink } from '../../data/products';

/**
 * The primary link for a product: its live app (when Available and
 * confirmed), otherwise its detail page, otherwise the enquiry form.
 */
const ProductLink = ({ product, className, label }) => {
  const link = getProductLink(product);
  const text = label ?? link.label;

  if (link.external) {
    return (
      <a href={link.href} className={className} target="_blank" rel="noopener noreferrer">
        {text} <ArrowUpRight aria-hidden="true" />
        <span className="sr-only"> (opens {product.name} in a new tab)</span>
      </a>
    );
  }
  return (
    <Link to={link.to} className={className}>
      {text} <ArrowRight aria-hidden="true" />
      <span className="sr-only"> — {product.name}</span>
    </Link>
  );
};

export default ProductLink;
