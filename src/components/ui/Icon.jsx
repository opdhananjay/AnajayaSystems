import * as LucideIcons from 'lucide-react';

const Icon = ({ name, className = '', size = 24, ...props }) => {
  const IconComponent = LucideIcons[name];
  
  if (!IconComponent) {
    console.warn(`Icon "${name}" not found in Lucide icons`);
    return null;
  }
  
  return <IconComponent className={className} size={size} {...props} />;
};

export default Icon;
