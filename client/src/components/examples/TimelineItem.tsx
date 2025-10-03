import TimelineItem from '../TimelineItem';

export default function TimelineItemExample() {
  return (
    <div className="max-w-4xl p-8 space-y-8">
      <TimelineItem
        year="2023 - Present"
        title="Senior Frontend Developer"
        organization="Tech Company"
        description="Leading frontend development for enterprise applications"
        index={0}
        isLeft={false}
      />
      <TimelineItem
        year="2021 - 2023"
        title="Frontend Developer"
        organization="Startup Inc"
        description="Built scalable web applications from scratch"
        index={1}
        isLeft={true}
      />
    </div>
  );
}
