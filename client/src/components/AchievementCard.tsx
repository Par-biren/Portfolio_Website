import { Card } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';

interface AchievementCardProps {
  icon: LucideIcon;
  number: string;
  label: string;
  index?: number;
}

export default function AchievementCard({ icon: Icon, number, label, index = 0 }: AchievementCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className="p-6 text-center hover-elevate active-elevate-2 transition-all" data-testid={`card-achievement-${label.toLowerCase().replace(/\s+/g, '-')}`}>
        <Icon className="h-8 w-8 mx-auto mb-3 text-primary" />
        <div className="text-3xl font-bold mb-1">{number}</div>
        <div className="text-sm text-muted-foreground">{label}</div>
      </Card>
    </motion.div>
  );
}
