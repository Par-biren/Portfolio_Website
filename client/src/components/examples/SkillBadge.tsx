import SkillBadge from '../SkillBadge';

export default function SkillBadgeExample() {
  const skills = ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'];
  
  return (
    <div className="flex flex-wrap gap-2 p-8">
      {skills.map((skill, index) => (
        <SkillBadge key={skill} skill={skill} index={index} />
      ))}
    </div>
  );
}
