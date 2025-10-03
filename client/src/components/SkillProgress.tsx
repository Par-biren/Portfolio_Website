import { motion } from 'framer-motion';
import { Progress } from '@/components/ui/progress';
import { useEffect, useState } from 'react';

interface SkillProgressProps {
  skill: string;
  percentage: number;
  index?: number;
}

export default function SkillProgress({ skill, percentage, index = 0 }: SkillProgressProps) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setValue(percentage);
    }, index * 100);

    return () => clearTimeout(timer);
  }, [percentage, index]);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="space-y-2"
    >
      <div className="flex justify-between items-center">
        <span className="font-medium">{skill}</span>
        <span className="text-sm text-muted-foreground">{percentage}%</span>
      </div>
      <Progress value={value} className="h-3" data-testid={`progress-${skill.toLowerCase().replace(/\s+/g, '-')}`} />
    </motion.div>
  );
}
