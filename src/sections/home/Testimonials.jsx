import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '../../data/siteData';
import SectionHeading from '../../components/ui/SectionHeading';

const TestimonialCard = ({ testimonial, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <div className="bg-white rounded-xl border border-gray-200/80 p-6 h-full relative transition-all duration-200 hover:shadow-[0_4px_16px_-4px_rgba(0,0,0,0.08)] hover:border-gray-300/80">
        {/* Quote Icon */}
        <div className="absolute top-5 right-5 w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
          <Quote className="w-4 h-4 text-gray-400" />
        </div>

        {/* Stars */}
        <div className="flex gap-0.5 mb-4">
          {[...Array(testimonial.rating)].map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
          ))}
        </div>

        {/* Testimonial Text */}
        <p className="text-sm text-gray-600 mb-5 leading-relaxed">
          "{testimonial.text}"
        </p>

        {/* Author */}
        <div className="flex items-center gap-3">
          {/* Avatar Placeholder */}
          <div className="w-9 h-9 rounded-full bg-primary-600 flex items-center justify-center">
            <span className="text-white text-sm font-semibold">
              {testimonial.name.charAt(0)}
            </span>
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">{testimonial.name}</p>
            <p className="text-xs text-gray-500">{testimonial.role} at {testimonial.company}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Testimonials = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Warm subtle gradient */}
      <div className="absolute inset-0 bg-section-warm" />
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      
      {/* Asymmetric accents */}
      <div className="absolute top-[20%] right-[-10%] w-[300px] h-[300px] bg-gradient-to-l from-primary-50/30 via-transparent to-transparent rounded-full blur-3xl" />
      
      <div className="container-custom relative z-10">
        <SectionHeading
          badge="Testimonials"
          title="What clients say"
          subtitle="Don't just take our word for it — hear from some of our satisfied clients."
        />

        <div className="grid md:grid-cols-2 gap-5">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
