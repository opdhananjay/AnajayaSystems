import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  ExternalLink, 
  CheckCircle, 
  Calendar,
  Building2,
  TrendingUp,
  X,
  Zap
} from 'lucide-react';
import { projects, projectCategories } from '../data/siteData';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';

const ProjectCard = ({ project, index, onClick }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onClick={() => onClick(project)}
      className="cursor-pointer"
    >
      <Card className="overflow-hidden h-full group">
        {/* Image Placeholder */}
        <div className="relative h-48 bg-gradient-to-br from-primary-50 via-gray-100 to-gray-50 overflow-hidden">
          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-30">
            <div className="grid grid-cols-4 gap-2 p-4 h-full">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="rounded bg-gray-300" />
              ))}
            </div>
          </div>
          
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-primary-600/90 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
              <ExternalLink className="w-5 h-5 text-white" />
            </div>
          </div>

          {/* Category Badge */}
          <div className="absolute top-3 left-3">
            <Badge variant="primary">{project.category}</Badge>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
            {project.title}
          </h3>
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {project.description}
          </p>

          {/* Technologies */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.technologies.slice(0, 4).map((tech) => (
              <span key={tech} className="px-2 py-0.5 text-xs rounded bg-gray-100 text-gray-600 border border-gray-200">
                {tech}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="px-2 py-0.5 text-xs rounded bg-gray-100 text-gray-400 border border-gray-200">
                +{project.technologies.length - 4}
              </span>
            )}
          </div>

          {/* View Details */}
          <div className="flex items-center gap-2 text-primary-600">
            <span className="text-sm font-medium">View Details</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-xl"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 hover:text-gray-700 hover:bg-gray-200 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image Header */}
        <div className="relative h-56 bg-gradient-to-br from-primary-100 via-gray-100 to-gray-50">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="grid grid-cols-5 gap-2 p-6 opacity-30">
              {[...Array(15)].map((_, i) => (
                <div key={i} className="w-8 h-8 rounded bg-gray-300" />
              ))}
            </div>
          </div>
          <div className="absolute top-4 left-4">
            <Badge variant="primary" size="lg">{project.category}</Badge>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{project.title}</h2>
          
          {/* Meta Info */}
          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex items-center gap-2 text-gray-500">
              <Building2 className="w-4 h-4" />
              <span className="text-sm">{project.client}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500">
              <Calendar className="w-4 h-4" />
              <span className="text-sm">{project.duration}</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-gray-600 mb-6">
            {project.fullDescription}
          </p>

          {/* Features */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Features</h3>
            <ul className="grid sm:grid-cols-2 gap-2">
              {project.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary-600 flex-shrink-0" />
                  <span className="text-gray-600 text-sm">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technologies */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Technologies Used</h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span key={tech} className="px-3 py-1 text-sm rounded-lg bg-gray-100 border border-gray-200 text-gray-600">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Impact */}
          <div className="p-4 rounded-xl bg-primary-50 border border-primary-200">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-5 h-5 text-primary-600" />
              </div>
              <div>
                <h4 className="text-gray-900 font-semibold mb-1">Business Impact</h4>
                <p className="text-gray-600 text-sm">{project.impact}</p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-8 flex gap-4">
            <Button to="/contact" className="flex-1">
              Start Similar Project
            </Button>
            <Button onClick={onClose} variant="secondary">
              Close
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        {/* Premium background */}
        <div className="absolute inset-0 bg-radial-accent" />
        <div className="absolute inset-0 bg-diagonal-lines opacity-30" />
        
        {/* Organic shapes */}
        <div className="absolute top-[15%] left-[5%] w-[400px] h-[400px] bg-gradient-to-br from-primary-100/20 via-transparent to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[350px] h-[350px] bg-gradient-to-tl from-violet-100/25 via-transparent to-transparent rounded-full blur-3xl" />
        
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block px-3 py-1 mb-5 text-xs font-semibold uppercase tracking-wider rounded-full bg-primary-50 text-primary-600 border border-primary-100"
            >
              Portfolio
            </motion.span>
            
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="text-[2.5rem] sm:text-5xl font-bold text-gray-900 mb-5 tracking-tight leading-tight"
            >
              Projects that{' '}
              <span className="text-primary-600">make an impact</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-base text-gray-600 leading-relaxed max-w-2xl mx-auto"
            >
              Explore our portfolio of successful projects across various industries. 
              Each project represents our commitment to quality and innovation.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-4 bg-white border-b border-gray-200/80">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-2"
          >
            {projectCategories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-4 py-2 rounded-lg font-medium transition-all text-sm ${
                  activeFilter === category
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <ProjectCard 
                  key={project.id} 
                  project={project} 
                  index={index}
                  onClick={setSelectedProject}
                />
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <p className="text-gray-500">No projects found in this category.</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 mb-6">
              <Zap className="w-4 h-4 text-white" />
              <span className="text-sm font-medium text-white">Have a project in mind?</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Let's Build Something Amazing Together
            </h2>
            <p className="text-lg text-white/80 mb-8">
              Your project could be our next success story. Tell us about your 
              vision and we'll bring it to life.
            </p>
            <Button to="/contact" size="lg" className="bg-white text-primary-600 hover:bg-gray-100">
              Start Your Project
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Portfolio;
