import { motion } from 'framer-motion';
import { Calendar, Rocket, Users, ThumbsUp } from 'lucide-react';
import { useCounter } from '../../hooks';
import { stats } from '../../data/siteData';

const iconMap = {
  Calendar,
  Rocket,
  Users,
  ThumbsUp,
};

const StatCard = ({ stat, index }) => {
  const [ref, count] = useCounter(stat.value.replace(/[^0-9]/g, ''), 2000);
  const IconComponent = iconMap[stat.icon];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="relative"
    >
      <div className="bg-white rounded-xl border border-gray-200/80 p-6 text-center transition-all duration-200 hover:shadow-[0_4px_16px_-4px_rgba(0,0,0,0.08)] hover:border-gray-300/80">
        {/* Icon */}
        <div className="w-10 h-10 mx-auto mb-4 rounded-lg bg-gray-100 flex items-center justify-center">
          <IconComponent className="w-5 h-5 text-gray-600" />
        </div>
        
        {/* Value */}
        <p className="text-3xl font-bold text-gray-900 mb-1 tracking-tight">
          {count}
          {stat.value.includes('+') && '+'}
          {stat.value.includes('%') && '%'}
        </p>
        
        {/* Label */}
        <p className="text-sm text-gray-500">{stat.label}</p>
      </div>
    </motion.div>
  );
};

const Stats = () => {
  return (
    <section className="py-16 relative overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50 via-gray-100/50 to-gray-50" />
      <div className="absolute inset-0 bg-diagonal-lines opacity-40" />
      
      <div className="container-custom relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
