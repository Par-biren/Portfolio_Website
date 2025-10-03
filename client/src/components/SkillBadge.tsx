import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';

interface SkillBadgeProps {
  skill: string;
  index?: number;
}

export default function SkillBadge({ skill, index = 0 }: SkillBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Badge 
        variant="secondary" 
        className="font-mono text-xs px-3 py-1.5 hover-elevate active-elevate-2 cursor-default transition-all"
        data-testid={`badge-skill-${skill.toLowerCase().replace(/\s+/g, '-')}`}
      >
        {skill}
      </Badge>
    </motion.div>
  );
}
