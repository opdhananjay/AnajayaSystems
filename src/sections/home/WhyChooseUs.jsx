import { motion } from 'framer-motion';
import { Cpu, Zap, Code2, MessageCircle, Rocket, HeartHandshake, Check } from 'lucide-react';
import { whyChooseUs } from '../../data/siteData';

const iconMap = {
  Cpu,
  Zap,
  Code2,
  MessageCircle,
  Rocket,
  HeartHandshake,
};

const WhyChooseUs = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Premium gradient background */}
      <div className="absolute inset-0 bg-section-subtle" />
      <div className="absolute inset-0 bg-dot-pattern opacity-30" />
      
      {/* Corner accent */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-gradient-to-br from-primary-50/40 via-transparent to-transparent rounded-full blur-3xl" />
      
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left Content */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block px-3 py-1 mb-5 text-xs font-semibold uppercase tracking-wider rounded-full bg-primary-50 text-primary-600 border border-primary-100"
            >
              Why choose us
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
              className="text-3xl md:text-[2.5rem] font-bold text-gray-900 mb-5 tracking-tight leading-tight"
            >
              Software that{' '}
              <span className="text-primary-600">scales</span> with you
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-base text-gray-600 mb-8 leading-relaxed"
            >
              We're not just developers — we're partners invested in your success. 
              Our team brings together technical excellence and business understanding 
              to deliver solutions that make an impact.
            </motion.p>

            <motion.ul
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="space-y-3"
            >
              {['Modern tech stack', 'Agile development', 'Transparent communication', 'On-time delivery'].map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary-600 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-white" strokeWidth={3} />
                  </div>
                  <span className="text-sm text-gray-700 font-medium">{item}</span>
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Right Content - Feature Cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {whyChooseUs.map((item, index) => {
              const IconComponent = iconMap[item.icon];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className={`bg-white rounded-xl border border-gray-200/80 p-5 transition-all duration-200 hover:shadow-[0_4px_16px_-4px_rgba(0,0,0,0.08)] hover:border-gray-300/80 ${index === 0 ? 'sm:col-span-2' : ''}`}
                >
                  {/* Icon */}
                  <div className="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center mb-3">
                    <IconComponent className="w-4.5 h-4.5 text-gray-600" />
                  </div>

                  <h3 className="text-sm font-semibold text-gray-900 mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
