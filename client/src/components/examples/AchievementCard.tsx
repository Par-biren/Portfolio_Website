import AchievementCard from '../AchievementCard';
import { Award } from 'lucide-react';

export default function AchievementCardExample() {
  return (
    <div className="max-w-xs p-8">
      <AchievementCard
        icon={Award}
        number="50+"
        label="Projects Completed"
        index={0}
      />
    </div>
  );
}
