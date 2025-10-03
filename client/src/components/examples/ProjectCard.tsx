import ProjectCard from '../ProjectCard';
import dashboardImage from '@assets/generated_images/Project_dashboard_screenshot_mockup_7cd60d54.png';

export default function ProjectCardExample() {
  return (
    <div className="max-w-sm p-8">
      <ProjectCard
        title="Dashboard App"
        description="A modern analytics dashboard with real-time data visualization"
        image={dashboardImage}
        techStack={['React', 'TypeScript', 'Chart.js']}
        liveUrl="#"
        githubUrl="#"
        onClick={() => console.log('Card clicked')}
      />
    </div>
  );
}
