import { motion } from 'framer-motion';
import { Search, FileText, Palette, Code2, TestTube, Rocket, HeartHandshake } from 'lucide-react';
import { developmentProcess } from '../../data/siteData';
import SectionHeading from '../../components/ui/SectionHeading';

const iconMap = {
  1: Search,
  2: FileText,
  3: Palette,
  4: Code2,
  5: TestTube,
  6: Rocket,
  7: HeartHandshake,
};

const ProcessStep = ({ step, index, isLast }) => {
  const IconComponent = iconMap[step.step];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="relative flex flex-col items-center text-center"
    >
      {/* Connector Line - Only on desktop */}
      {!isLast && (
        <div className="hidden lg:block absolute top-5 left-[calc(50%+20px)] w-[calc(100%-40px)] h-[1px] bg-gradient-to-r from-gray-200 via-gray-200 to-transparent" />
      )}

      {/* Step Number Badge */}
      <div className="relative mb-4">
        <div className="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center shadow-sm">
          <IconComponent className="w-4.5 h-4.5 text-white" />
        </div>
        <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-white border-2 border-primary-600 flex items-center justify-center">
          <span className="text-[10px] font-bold text-primary-600">{step.step}</span>
        </div>
      </div>

      {/* Content */}
      <h3 className="text-sm font-semibold text-gray-900 mb-1">
        {step.title}
      </h3>
      <p className="text-xs text-gray-500 leading-relaxed max-w-[120px]">
        {step.description}
      </p>
    </motion.div>
  );
};

const Process = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Subtle geometric accent */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-bl from-gray-100/80 via-transparent to-transparent" />
      <div className="absolute bottom-0 left-0 w-[200px] h-[200px] bg-gradient-to-tr from-gray-50/60 via-transparent to-transparent" />
      
      <div className="container-custom relative z-10">
        <SectionHeading
          badge="Process"
          title="How we work"
          subtitle="A proven methodology that ensures quality delivery on every project."
        />

        {/* Timeline - Horizontal on desktop, vertical grid on mobile */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-8 lg:gap-4">
          {developmentProcess.map((step, index) => (
            <ProcessStep 
              key={step.step} 
              step={step} 
              index={index}
              isLast={index === developmentProcess.length - 1}
              total={developmentProcess.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
