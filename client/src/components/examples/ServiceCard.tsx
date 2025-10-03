import ServiceCard from '../ServiceCard';
import { Code2 } from 'lucide-react';

export default function ServiceCardExample() {
  return (
    <div className="max-w-sm p-8">
      <ServiceCard
        icon={Code2}
        title="Web Development"
        description="Building responsive and performant web applications using modern technologies"
        index={0}
      />
    </div>
  );
}
