import SkillProgress from '../SkillProgress';

export default function SkillProgressExample() {
  return (
    <div className="max-w-md p-8 space-y-4">
      <SkillProgress skill="React" percentage={90} index={0} />
      <SkillProgress skill="TypeScript" percentage={85} index={1} />
      <SkillProgress skill="Node.js" percentage={80} index={2} />
    </div>
  );
}
