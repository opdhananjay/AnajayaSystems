import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Cloud, Users, Building2, Globe, Smartphone, Brain, Webhook, Workflow } from 'lucide-react';
import { services } from '../../data/siteData';
import SectionHeading from '../../components/ui/SectionHeading';

const iconMap = {
  Code2,
  Cloud,
  Users,
  Building2,
  Globe,
  Smartphone,
  Brain,
  Webhook,
  Workflow,
};

const ServiceCard = ({ service, index }) => {
  const IconComponent = iconMap[service.icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link to="/services" className="block h-full">
        <div className="h-full bg-white rounded-xl border border-gray-200/80 p-6 transition-all duration-200 hover:shadow-[0_8px_24px_-8px_rgba(0,0,0,0.1)] hover:border-gray-300/80 hover:-translate-y-0.5 group">
          {/* Icon */}
          <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center mb-4 group-hover:bg-primary-50 transition-colors duration-200">
            <IconComponent className="w-5 h-5 text-gray-600 group-hover:text-primary-600 transition-colors duration-200" />
          </div>
          
          {/* Content */}
          <h3 className="text-base font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors duration-200">
            {service.title}
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-2">
            {service.shortDescription}
          </p>
          
          {/* Arrow */}
          <div className="flex items-center gap-1.5 text-gray-400 group-hover:text-primary-600 transition-colors duration-200">
            <span className="text-xs font-medium">Learn more</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

const ServicesPreview = () => {
  const displayedServices = services.slice(0, 6);

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Subtle diagonal lines for texture */}
      <div className="absolute inset-0 bg-diagonal-lines opacity-50" />
      
      <div className="container-custom relative z-10">
        <SectionHeading
          badge="Services"
          title="What we build"
          subtitle="Comprehensive software development services designed to help businesses scale and automate their operations."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayedServices.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="text-center mt-12"
        >
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 hover:text-gray-900 transition-all duration-200"
          >
            <span>View all services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesPreview;
