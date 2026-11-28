const GradientBackground = ({ children, className = '' }) => {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Animated gradient orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-accent-purple/30 rounded-full blur-[120px] animate-float" />
        <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-accent-blue/30 rounded-full blur-[100px] animate-float animation-delay-200" />
        <div className="absolute bottom-0 left-1/2 w-[600px] h-[600px] bg-accent-cyan/20 rounded-full blur-[140px] animate-float animation-delay-400" />
      </div>
      
      {/* Grid overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default GradientBackground;
