import { motion } from 'framer-motion';
import ServiceCard from '@/components/ServiceCard';
import { Code2, Palette, Smartphone, Rocket, Database, Settings } from 'lucide-react';
import { services } from '@shared/data/portfolio';

const serviceIcons = [Code2, Palette, Smartphone, Rocket, Database, Settings];

export default function Services() {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6" data-testid="text-services-title">
            Services
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive web development services tailored to bring your digital vision to life.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => (
            <ServiceCard 
              key={service.title} 
              icon={serviceIcons[index]} 
              {...service} 
              index={index} 
            />
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent rounded-2xl p-12 text-center"
        >
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's collaborate to create something amazing. I'm available for freelance
            projects and consulting opportunities.
          </p>
          <a href="/contact">
            <button className="bg-primary text-primary-foreground hover-elevate active-elevate-2 px-8 py-3 rounded-lg font-medium transition-all" data-testid="button-get-started">
              Get Started
            </button>
          </a>
        </motion.div>
      </div>
    </div>
  );
}
