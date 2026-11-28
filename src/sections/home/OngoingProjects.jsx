/**
 * ============================================================================
 * ONGOINGPROJECTS.JSX - Premium Ongoing Projects Showcase
 * ============================================================================
 * 
 * Enterprise-grade showcase for actively developed projects
 * 
 * Features:
 * - Premium project cards with status badges
 * - Key features grid with icons
 * - Business benefits showcase
 * - Live demo button with external link
 * - Smooth animations and hover effects
 * - Fully responsive design
 * ============================================================================
 */

import { motion } from 'framer-motion';
import { ExternalLink, Sparkles } from 'lucide-react';
import { ongoingProjects } from '../../data/siteData';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Icon from '../../components/ui/Icon';
import Button from '../../components/ui/Button';
import SectionWrapper from '../../components/ui/SectionWrapper';
import SectionHeading from '../../components/ui/SectionHeading';

const OngoingProjects = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <SectionWrapper id="projects">
      {/* Section Header */}
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-primary-50 to-violet-50 border border-primary-200/50 shadow-xs mb-6"
        >
          <Sparkles className="w-4 h-4 text-primary-600" />
          <span className="text-xs font-semibold text-primary-700">
            Active Development
          </span>
        </motion.div>

        <SectionHeading
          title="Ongoing Projects"
          subtitle="Premium software solutions actively being developed and improved"
        />
      </div>

      {/* Projects Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid lg:grid-cols-1 gap-8 max-w-4xl mx-auto"
      >
        {ongoingProjects.map((project) => (
          <motion.div
            key={project.id}
            variants={itemVariants}
            className="group"
          >
            <Card
              variant="elevated"
              className="overflow-hidden bg-gradient-to-br from-white via-white to-gray-50/50"
            >
              {/* Card Header */}
              <div className="relative p-8 border-b border-gray-100/50 bg-gradient-to-r from-white to-gray-50/30">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex-1">
                    <motion.h3
                      initial={{ opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.1 }}
                      viewport={{ once: true }}
                      className="text-3xl font-bold text-gray-900 mb-2"
                    >
                      {project.name}
                    </motion.h3>
                    <motion.p
                      initial={{ opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.15 }}
                      viewport={{ once: true }}
                      className="text-base text-gray-600 max-w-2xl"
                    >
                      {project.shortDescription}
                    </motion.p>
                  </div>

                  {/* Status Badge */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.2 }}
                    viewport={{ once: true }}
                  >
                    <Badge variant="primary" size="lg" className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
                      {project.status}
                    </Badge>
                  </motion.div>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-8">
                {/* Key Features Section */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="mb-10"
                >
                  <h4 className="text-lg font-semibold text-gray-900 mb-5 flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-primary-600" />
                    Key Features
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {project.keyFeatures.map((feature, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.2 + idx * 0.05 }}
                        viewport={{ once: true }}
                        className="group/feature flex gap-3 p-3 rounded-lg bg-gradient-to-br from-gray-50 to-transparent hover:bg-primary-50/40 transition-all duration-200"
                      >
                        <div className="flex-shrink-0 pt-1">
                          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-100 to-primary-50 flex items-center justify-center text-primary-600 group-hover/feature:scale-110 transition-transform duration-200">
                            <Icon
                              name={feature.icon}
                              size={18}
                              className="text-primary-600"
                            />
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-gray-900">
                            {feature.title}
                          </p>
                          <p className="text-xs text-gray-500 mt-0.5">
                            {feature.description}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Business Benefits Section */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                  viewport={{ once: true }}
                  className="mb-10 p-6 rounded-lg bg-gradient-to-r from-primary-50/60 to-violet-50/60 border border-primary-100/50"
                >
                  <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-primary-600" />
                    Business Benefits
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {project.businessBenefits.map((benefit, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 0.3 + idx * 0.05 }}
                        viewport={{ once: true }}
                        className="flex items-start gap-2.5"
                      >
                        <div className="flex-shrink-0 mt-0.5">
                          <div className="w-5 h-5 rounded-full bg-primary-600 flex items-center justify-center text-white text-xs font-bold">
                            ✓
                          </div>
                        </div>
                        <span className="text-sm text-gray-700 font-medium">
                          {benefit}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* CTA Section */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.4 }}
                  viewport={{ once: true }}
                  className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-100"
                >
                  <Button
                    href={project.liveUrl}
                    variant="primary"
                    size="md"
                    className="flex-1"
                    icon={<ExternalLink className="w-4 h-4" />}
                  >
                    View Live Demo
                  </Button>
                  <Button
                    to="/contact"
                    variant="outline"
                    size="md"
                    className="flex-1"
                  >
                    Learn More
                  </Button>
                </motion.div>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
};

export default OngoingProjects;
