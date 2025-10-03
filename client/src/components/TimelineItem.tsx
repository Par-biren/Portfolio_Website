import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';

interface TimelineItemProps {
  year: string;
  title: string;
  organization: string;
  description: string;
  index?: number;
  isLeft?: boolean;
}

export default function TimelineItem({ 
  year, 
  title, 
  organization, 
  description, 
  index = 0,
  isLeft = false 
}: TimelineItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15 }}
      className={`flex items-center gap-8 ${isLeft ? 'md:flex-row-reverse' : 'md:flex-row'}`}
    >
      <div className={`flex-1 ${isLeft ? 'md:text-right' : 'md:text-left'}`}>
        <Card className="p-6" data-testid={`card-timeline-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          <div className="font-mono text-sm text-primary mb-2">{year}</div>
          <h3 className="text-lg font-bold mb-1">{title}</h3>
          <p className="text-sm text-muted-foreground mb-3">{organization}</p>
          <p className="text-sm">{description}</p>
        </Card>
      </div>
      
      <div className="hidden md:flex items-center justify-center flex-shrink-0">
        <div className="h-4 w-4 rounded-full bg-primary border-4 border-background shadow-lg" />
      </div>
      
      <div className="flex-1 hidden md:block" />
    </motion.div>
  );
}
