import { motion } from 'framer-motion';
import TimelineItem from '@/components/TimelineItem';
import AchievementCard from '@/components/AchievementCard';
import SkillProgress from '@/components/SkillProgress';
import { Award, Users, Coffee, Star } from 'lucide-react';

const timeline = [
  {
    year: '2023 - Present',
    title: 'Senior Frontend Developer',
    organization: 'Tech Innovations Inc.',
    description: 'Leading frontend architecture and mentoring junior developers. Building scalable React applications.',
  },
  {
    year: '2021 - 2023',
    title: 'Frontend Developer',
    organization: 'Digital Solutions Co.',
    description: 'Developed responsive web applications using React, TypeScript, and modern CSS frameworks.',
  },
  {
    year: '2019 - 2021',
    title: 'Junior Web Developer',
    organization: 'Creative Agency',
    description: 'Started my journey building landing pages and small web applications for clients.',
  },
  {
    year: '2019',
    title: 'Computer Science Degree',
    organization: 'University of Technology',
    description: 'Graduated with honors, specializing in web development and software engineering.',
  },
];

const achievements = [
  { icon: Award, number: '50+', label: 'Projects Completed' },
  { icon: Users, number: '30+', label: 'Happy Clients' },
  { icon: Coffee, number: '1000+', label: 'Cups of Coffee' },
  { icon: Star, number: '15+', label: 'Awards Won' },
];

const skills = [
  { skill: 'React & Next.js', percentage: 95 },
  { skill: 'TypeScript', percentage: 90 },
  { skill: 'UI/UX Design', percentage: 85 },
  { skill: 'Node.js & APIs', percentage: 80 },
  { skill: 'CSS & Tailwind', percentage: 95 },
  { skill: 'Testing & DevOps', percentage: 75 },
];

export default function About() {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6" data-testid="text-about-title">
            About Me
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-about-description">
            A passionate frontend developer with a keen eye for design and a commitment
            to creating exceptional user experiences.
          </p>
        </motion.div>

        {/* Professional Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Professional Summary</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              With over 5 years of experience in frontend development, I specialize in
              building modern, responsive web applications using React, TypeScript, and
              cutting-edge web technologies. My passion lies in transforming complex
              problems into simple, beautiful, and intuitive designs.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I believe in writing clean, maintainable code and staying up-to-date with
              the latest industry trends. When I'm not coding, you can find me
              contributing to open-source projects or exploring new design patterns.
            </p>
          </div>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <h2 className="text-3xl font-bold mb-12 text-center">Achievements</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <AchievementCard key={index} {...achievement} index={index} />
            ))}
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <h2 className="text-3xl font-bold mb-12 text-center">Experience & Education</h2>
          <div className="relative max-w-4xl mx-auto">
            {/* Vertical line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-border transform -translate-x-1/2" />
            
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <TimelineItem
                  key={index}
                  {...item}
                  index={index}
                  isLeft={index % 2 === 0}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold mb-12 text-center">Technical Skills</h2>
          <div className="max-w-3xl mx-auto space-y-6">
            {skills.map((skill, index) => (
              <SkillProgress key={skill.skill} {...skill} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
