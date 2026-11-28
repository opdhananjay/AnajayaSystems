/**
 * ============================================================================
 * BUTTON.JSX - Reusable Button Component
 * ============================================================================
 * 
 * A flexible button component that supports:
 * - Multiple variants (primary, secondary, outline, ghost)
 * - Multiple sizes (sm, md, lg, xl)
 * - Internal links (using React Router's Link)
 * - External links (opens in new tab)
 * - Regular onClick buttons
 * - Loading states with spinner
 * - Icons (left or right position)
 * 
 * USAGE EXAMPLES:
 * 
 * Primary button:
 * <Button onClick={handleClick}>Click Me</Button>
 * 
 * Link to internal page:
 * <Button to="/contact">Contact Us</Button>
 * 
 * External link:
 * <Button href="https://example.com">Visit Site</Button>
 * 
 * With icon:
 * <Button icon={<ArrowRight />}>Next</Button>
 * 
 * Loading state:
 * <Button loading={isSubmitting}>Submit</Button>
 * 
 * Different variants:
 * <Button variant="secondary">Cancel</Button>
 * <Button variant="outline">Learn More</Button>
 * <Button variant="ghost">Skip</Button>
 * ============================================================================
 */

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';

const Button = ({
  children,
  variant = 'primary',   // Button style variant
  size = 'md',           // Button size
  href,                  // External URL (opens in new tab)
  to,                    // Internal route path (React Router)
  onClick,               // Click handler for regular buttons
  disabled = false,      // Disabled state
  loading = false,       // Shows loading spinner
  icon,                  // Icon element to display
  iconPosition = 'right', // Icon position: 'left' or 'right'
  className = '',        // Additional CSS classes
  ...props
}) => {
  /* Base styles applied to all button variants */
  const baseStyles = `
    inline-flex items-center justify-center gap-2 font-semibold
    transition-all duration-200 rounded-lg
    disabled:opacity-50 disabled:cursor-not-allowed
  `;

  /* 
   * VARIANT STYLES - Refined for premium feel
   */
  const variants = {
    primary: `
      bg-primary-600 text-white shadow-sm
      hover:bg-primary-700 hover:shadow-md
    `,
    secondary: `
      bg-white border border-gray-200 text-gray-700
      hover:bg-gray-50 hover:border-gray-300
    `,
    outline: `
      bg-transparent border border-primary-600 text-primary-600
      hover:bg-primary-50
    `,
    ghost: `
      bg-transparent text-gray-600
      hover:text-gray-900 hover:bg-gray-100
    `,
  };

  /* Size variations for different contexts */
  const sizes = {
    sm: 'px-3.5 py-2 text-sm',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3 text-sm',
    xl: 'px-7 py-3.5 text-base',
  };

  const buttonStyles = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  /* Button content with conditional loading spinner and icon */
  const content = (
    <>
      {loading && <Loader2 className="w-4 h-4 animate-spin" />}
      {!loading && icon && iconPosition === 'left' && icon}
      <span>{children}</span>
      {!loading && icon && iconPosition === 'right' && icon}
    </>
  );

  /* EXTERNAL LINK - Opens in new tab with security attributes */
  if (href) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`group ${buttonStyles}`}
        whileHover={{ scale: disabled ? 1 : 1.02 }}
        whileTap={{ scale: disabled ? 1 : 0.98 }}
        {...props}
      >
        {content}
      </motion.a>
    );
  }

  /* INTERNAL LINK - Uses React Router for SPA navigation */
  if (to) {
    return (
      <Link to={to}>
        <motion.span
          className={`group ${buttonStyles}`}
          whileHover={{ scale: disabled ? 1 : 1.02 }}
          whileTap={{ scale: disabled ? 1 : 0.98 }}
          {...props}
        >
          {content}
        </motion.span>
      </Link>
    );
  }

  /* REGULAR BUTTON - Standard click handler */
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled || loading}
      className={`group ${buttonStyles}`}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      {...props}
    >
      {content}
    </motion.button>
  );
};

export default Button;
