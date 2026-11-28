import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { projects } from '../../data/siteData';
import SectionHeading from '../../components/ui/SectionHeading';

const ProjectCard = ({ project, index, featured = false }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className={featured ? 'md:col-span-2' : ''}
    >
      <div className="bg-white rounded-xl border border-gray-200/80 overflow-hidden h-full group transition-all duration-200 hover:shadow-[0_8px_24px_-8px_rgba(0,0,0,0.1)] hover:border-gray-300/80">
        {/* Image Placeholder */}
        <div className={`relative overflow-hidden ${featured ? 'h-48' : 'h-40'} bg-gradient-to-br from-gray-100 to-gray-50`}>
          {/* Placeholder visual */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="grid grid-cols-4 gap-1.5 p-4 opacity-20">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="w-4 h-4 rounded bg-gray-400" />
              ))}
            </div>
          </div>
          
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-gray-900/85 opacity-0 group-hover:opacity-100 transition-all duration-200 flex items-center justify-center">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
              <ExternalLink className="w-4 h-4 text-white" />
            </div>
          </div>

          {/* Category Badge */}
          <div className="absolute top-3 left-3">
            <span className="px-2.5 py-1 text-xs font-medium rounded-md bg-white/90 text-gray-700 backdrop-blur-sm">
              {project.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="text-base font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-gray-600 mb-4 line-clamp-2 leading-relaxed">
            {project.description}
          </p>

          {/* Technologies */}
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 3).map((tech) => (
              <span key={tech} className="px-2 py-0.5 text-xs rounded-md bg-gray-100 text-gray-600">
                {tech}
              </span>
            ))}
            {project.technologies.length > 3 && (
              <span className="px-2 py-0.5 text-xs rounded-md bg-gray-100 text-gray-400">
                +{project.technologies.length - 3}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const PortfolioPreview = () => {
  const displayedProjects = projects.slice(0, 4);

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Premium layered background */}
      <div className="absolute inset-0 bg-section-subtle" />
      <div className="absolute inset-0 bg-dot-pattern opacity-25" />
      
      {/* Organic shapes */}
      <div className="absolute bottom-[10%] right-[5%] w-[350px] h-[350px] bg-gradient-to-tl from-violet-50/30 via-transparent to-transparent rounded-full blur-3xl" />
      <div className="absolute top-[10%] left-[-5%] w-[250px] h-[250px] bg-gradient-to-br from-primary-50/25 via-transparent to-transparent rounded-full blur-3xl" />
      
      <div className="container-custom relative z-10">
        <SectionHeading
          badge="Portfolio"
          title="Featured projects"
          subtitle="Take a look at some of the projects we've delivered for clients across various industries."
        />

        <div className="grid md:grid-cols-2 gap-5">
          {displayedProjects.map((project, index) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              index={index}
              featured={index === 0}
            />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="text-center mt-12"
        >
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 transition-all duration-200"
          >
            <span>View all projects</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioPreview;
