import { motion } from 'framer-motion';

const SectionWrapper = ({
  children,
  className = '',
  id,
  gradient = false,
  mesh = false,
  ...props
}) => {
  const backgroundStyles = mesh 
    ? 'mesh-bg' 
    : gradient 
      ? 'bg-gradient-to-b from-dark-950 via-dark-900 to-dark-950' 
      : '';

  return (
    <section
      id={id}
      className={`section-padding relative overflow-hidden ${backgroundStyles} ${className}`}
      {...props}
    >
      {/* Optional background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="floating-shape w-96 h-96 bg-accent-purple top-0 left-1/4" />
        <div className="floating-shape w-80 h-80 bg-accent-blue bottom-0 right-1/4 animation-delay-200" />
      </div>
      
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="container-custom relative z-10"
      >
        {children}
      </motion.div>
    </section>
  );
};

export default SectionWrapper;
