import { useState } from 'react';
import { motion } from 'framer-motion';
import ProjectCard from '@/components/ProjectCard';
import ProjectModal from '@/components/ProjectModal';
import { Button } from '@/components/ui/button';
import dashboardImage from '@assets/generated_images/Project_dashboard_screenshot_mockup_7cd60d54.png';
import ecommerceImage from '@assets/generated_images/E-commerce_project_mockup_screenshot_3ab0eb73.png';
import mobileAppImage from '@assets/generated_images/Mobile_app_project_screenshot_d952023f.png';

// Mock data
const projects = [
  {
    id: '1',
    title: 'Analytics Dashboard',
    description: 'A comprehensive analytics dashboard with real-time data visualization and reporting features.',
    image: dashboardImage,
    techStack: ['React', 'TypeScript', 'Chart.js', 'Tailwind CSS'],
    category: 'React',
    liveUrl: '#',
    githubUrl: '#',
    fullDescription: 'This analytics dashboard provides real-time insights into business metrics with beautiful data visualization. Built with React and TypeScript for type safety and maintainability. Features include customizable widgets, export functionality, and responsive design.',
  },
  {
    id: '2',
    title: 'E-Commerce Platform',
    description: 'Modern e-commerce solution with seamless checkout and inventory management.',
    image: ecommerceImage,
    techStack: ['Next.js', 'Stripe', 'PostgreSQL', 'Redux'],
    category: 'Next.js',
    liveUrl: '#',
    githubUrl: '#',
    fullDescription: 'A full-featured e-commerce platform with product catalog, shopping cart, payment processing, and order management. Integrated with Stripe for secure payments and built on Next.js for optimal performance.',
  },
  {
    id: '3',
    title: 'Social Media App',
    description: 'Engaging social platform with real-time messaging and content sharing.',
    image: mobileAppImage,
    techStack: ['React Native', 'Firebase', 'Redux', 'WebSocket'],
    category: 'UI/UX',
    liveUrl: '#',
    githubUrl: '#',
    fullDescription: 'A modern social media application featuring real-time chat, post feeds, and user interactions. Built with React Native for cross-platform compatibility and Firebase for backend services.',
  },
  {
    id: '4',
    title: 'Task Management Tool',
    description: 'Collaborative task management with drag-and-drop interface.',
    image: dashboardImage,
    techStack: ['React', 'DnD Kit', 'Node.js', 'MongoDB'],
    category: 'React',
    liveUrl: '#',
    githubUrl: '#',
    fullDescription: 'An intuitive task management tool with drag-and-drop functionality, team collaboration features, and progress tracking. Perfect for agile teams and project management.',
  },
  {
    id: '5',
    title: 'Portfolio Website Builder',
    description: 'No-code portfolio builder with customizable templates.',
    image: ecommerceImage,
    techStack: ['Next.js', 'Framer Motion', 'Tailwind CSS'],
    category: 'Next.js',
    liveUrl: '#',
    githubUrl: '#',
    fullDescription: 'A drag-and-drop portfolio builder that lets users create stunning portfolios without coding. Features include template library, real-time preview, and one-click deployment.',
  },
  {
    id: '6',
    title: 'Fitness Tracking App',
    description: 'Mobile app for tracking workouts and nutrition goals.',
    image: mobileAppImage,
    techStack: ['React Native', 'GraphQL', 'Apollo', 'AWS'],
    category: 'UI/UX',
    liveUrl: '#',
    githubUrl: '#',
    fullDescription: 'A comprehensive fitness tracking application with workout plans, nutrition tracking, and progress analytics. Syncs across devices and integrates with popular fitness wearables.',
  },
];

const categories = ['All', 'React', 'Next.js', 'UI/UX'];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6" data-testid="text-projects-title">
            My Projects
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A collection of my recent work showcasing various technologies and design approaches.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category)}
              data-testid={`button-filter-${category.toLowerCase()}`}
            >
              {category}
            </Button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <ProjectCard
                {...project}
                onClick={() => setSelectedProject(project)}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <ProjectModal
          open={!!selectedProject}
          onClose={() => setSelectedProject(null)}
          project={selectedProject}
        />
      )}
    </div>
  );
}
