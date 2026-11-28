import { PRODUCT_STATUS } from '../../data/products';

/** Product status pill: dot + text, never colour alone. */
const StatusBadge = ({ status, className = '' }) => {
  const config = PRODUCT_STATUS[status] ?? PRODUCT_STATUS['coming-soon'];
  return (
    <span className={`status ${config.className} ${className}`} title={config.description}>
      {config.label}
    </span>
  );
};

export default StatusBadge;
