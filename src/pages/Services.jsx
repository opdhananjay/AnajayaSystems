/**
 * ============================================================================
 * SERVICES.JSX - Services Page
 * ============================================================================
 * 
 * Displays all services offered by Anjaya Systems with detailed information.
 * 
 * PAGE STRUCTURE:
 * 1. Hero Section - Page title and introduction
 * 2. Quick Navigation - Sticky nav for jumping to services
 * 3. Services List - Detailed cards for each service
 * 4. CTA Section - Call to action for consultation
 * 
 * DATA SOURCE:
 * Services data comes from /data/siteData.js
 * Each service includes: title, description, icon, benefits, industries
 * 
 * ICON MAPPING:
 * Icons are stored as strings in data and mapped to Lucide components
 * via the iconMap object below.
 * 
 * To add a new service:
 * 1. Add service data to services array in siteData.js
 * 2. If using a new icon, add it to iconMap below
 * ============================================================================
 */

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Code2, 
  Cloud, 
  Users, 
  Building2, 
  Globe, 
  Smartphone, 
  Brain, 
  Webhook, 
  Workflow,
  Wrench,
  CheckCircle
} from 'lucide-react';
import { services } from '../data/siteData';
import Seo from '../seo/Seo';

/**
 * ICON MAP
 * --------
 * Maps string icon names (from siteData.js) to actual Lucide components.
 * When adding a new service with a different icon, add the mapping here.
 */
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
  Wrench,
};

/**
 * ServiceSection Component
 * ------------------------
 * Renders a single service with all its details.
 * Alternates layout direction for visual variety.
 * 
 * Props:
 * - service: Service data object
 * - index: Position in list (for animation delays)
 * - isReversed: Whether to flip the layout
 */
const ServiceSection = ({ service, isReversed }) => {
  const IconComponent = iconMap[service.icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      id={service.title.toLowerCase().replace(/\\s+/g, '-')}
      className="scroll-mt-24"
    >
      <div className="bg-white rounded-xl border border-gray-200/80 p-7 lg:p-8 overflow-hidden transition-all duration-200 hover:shadow-[0_4px_16px_-4px_rgba(0,0,0,0.08)] hover:border-gray-300/80">
        <div className={`grid lg:grid-cols-2 gap-10 items-center ${isReversed ? 'lg:flex-row-reverse' : ''}`}>
          
          {/* Service Content */}
          <div className={isReversed ? 'lg:order-2' : ''}>
            {/* Service Icon & Title */}
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-lg bg-primary-600 flex items-center justify-center">
                <IconComponent className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-xs font-semibold text-primary-600 uppercase tracking-wider">Service</span>
                <h2 className="text-xl lg:text-2xl font-bold text-gray-900 tracking-tight">
                  {service.title}
                </h2>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-gray-600 mb-5 leading-relaxed">
              {service.description}
            </p>

            {/* Benefits */}
            <div className="mb-5">
              <h4 className="text-sm text-gray-900 font-semibold mb-3">Key Benefits</h4>
              <ul className="grid sm:grid-cols-2 gap-2">
                {service.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-primary-600 flex-shrink-0" />
                    <span className="text-gray-600 text-xs">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Industries */}
            {/* <div className="mb-6">
              <h4 className="text-sm text-gray-900 font-semibold mb-2">Industries Served</h4>
              <p className="text-gray-500 text-xs">
                {service.industries.join(' • ')}
              </p>
            </div> */}

            {/* CTA */}
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-all duration-200"
            >
              Discuss your project
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Visual */}
          <div className={`relative ${isReversed ? 'lg:order-1' : ''}`}>
            <div className="aspect-square max-w-xs mx-auto relative">
              <div className="relative bg-gray-50 rounded-xl border border-gray-100 p-6 h-full flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-xl bg-primary-600 flex items-center justify-center mb-4">
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-base font-semibold text-gray-900 text-center mb-1.5">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-center text-xs leading-relaxed">
                  {service.shortDescription}
                </p>
                
                {/* Decorative elements */}
                <div className="absolute top-3 right-3 w-12 h-12 border border-gray-200/60 rounded-lg" />
                <div className="absolute bottom-3 left-3 w-8 h-8 border border-gray-200/60 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Services = () => {
  return (
    <div className="pt-16">
      <Seo
        title="Services"
        description="Anjaya Systems services: custom software development, CRM and ERP systems, web applications, mobile apps and API integrations."
        pathname="/services"
        keywords={[
          'custom software development services',
          'SaaS development services',
          'CRM and ERP development services',
          'web application development services',
          'API development and integrations',
        ]}
      />
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-section-subtle" />
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />

      {/* Gradient Accents */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-to-bl from-primary-100/30 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-gradient-to-tr from-violet-100/20 to-transparent rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <div className="max-w-3xl mx-auto text-center">

          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center px-3 py-1 mb-5 text-xs font-semibold uppercase tracking-wider rounded-full bg-primary-50 text-primary-600 border border-primary-100"
          >
            Our Services
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="text-[2.5rem] sm:text-5xl font-bold text-gray-900 mb-6 tracking-tight leading-tight"
          >
            Software
            <span className="block text-primary-600">
              Built Around Your Business
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto"
          >
            We help startups and growing businesses build custom software,
            SaaS products, CRM systems, web applications, and automation
            solutions that improve efficiency and support long-term growth.
          </motion.p>

        </div>
      </div>
    </section>

      {/* Quick Navigation */}
      <section className="py-3 border-y border-gray-200/80 bg-white/90 backdrop-blur-md sticky top-16 z-30">
        <div className="container-custom">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {services.map((service) => {
              const IconComponent = iconMap[service.icon];
              return (
                <a
                  key={service.id}
                  href={`#${service.title.toLowerCase().replace(/\s+/g, '-')}`}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-50 border border-gray-200/80 text-gray-600 whitespace-nowrap hover:bg-gray-100 hover:text-gray-900 hover:border-gray-300/80 transition-all text-xs font-medium"
                >
                  <IconComponent className="w-3.5 h-3.5" />
                  <span>{service.title}</span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-diagonal-lines opacity-30" />
        <div className="absolute top-[30%] left-[-10%] w-[400px] h-[400px] bg-gradient-to-r from-gray-100/40 via-transparent to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-[20%] right-[-5%] w-[300px] h-[300px] bg-gradient-to-l from-primary-50/20 via-transparent to-transparent rounded-full blur-3xl" />
        
        <div className="container-custom relative z-10">
          <div className="space-y-6">
            {services.map((service, index) => (
              <ServiceSection 
                key={service.id} 
                service={service} 
                index={index}
                isReversed={index % 2 !== 0}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-section-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        <div className="absolute top-0 left-[20%] w-[500px] h-[500px] bg-gradient-to-b from-primary-900/20 via-transparent to-transparent rounded-full blur-3xl" />
        
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-[2.5rem] font-bold text-white mb-5 tracking-tight">
              Let's discuss your project
            </h2>
            <p className="text-base text-gray-400 mb-8 leading-relaxed">
              Every business is unique. Tell us about your requirements and 
              we'll create a custom solution that fits your needs perfectly.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-gray-900 bg-white rounded-lg hover:bg-gray-100 transition-all duration-200"
            >
              Get free consultation
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;
