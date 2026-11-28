/**
 * ============================================================================
 * CARD.JSX - Premium Card Component
 * ============================================================================
 * 
 * A polished card component with enterprise-quality styling:
 * - Clean borders and refined shadows
 * - Subtle hover effects
 * - Multiple variants for different contexts
 * ============================================================================
 */

import { motion } from 'framer-motion';

const Card = ({
  children,
  variant = 'default',
  hover = true,
  className = '',
  onClick,
  ...props
}) => {
  const variants = {
    default: 'bg-white border border-gray-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.04)]',
    elevated: 'bg-white border border-gray-100 shadow-md',
    outlined: 'bg-white border border-gray-200',
    subtle: 'bg-gray-50/80 border border-gray-100',
  };

  return (
    <motion.div
      className={`
        relative rounded-xl overflow-hidden
        ${variants[variant]}
        ${hover ? 'transition-all duration-200 hover:shadow-[0_8px_24px_-8px_rgba(0,0,0,0.1)] hover:border-gray-300/80' : ''}
        ${className}
      `}
      whileHover={hover ? { y: -2 } : {}}
      transition={{ type: 'tween', duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;
