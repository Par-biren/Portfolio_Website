import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github, X } from 'lucide-react';

interface ProjectModalProps {
  open: boolean;
  onClose: () => void;
  project: {
    title: string;
    description: string;
    image: string;
    techStack: string[];
    liveUrl?: string;
    githubUrl?: string;
    fullDescription?: string;
  };
}

export default function ProjectModal({ open, onClose, project }: ProjectModalProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto" data-testid="modal-project-details">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">{project.title}</DialogTitle>
          <DialogDescription>{project.description}</DialogDescription>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          <div className="aspect-video rounded-lg overflow-hidden bg-muted">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div>
            <h3 className="font-semibold mb-3">Technology Stack</h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <Badge key={tech} variant="secondary" className="font-mono">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          {project.fullDescription && (
            <div>
              <h3 className="font-semibold mb-3">About This Project</h3>
              <p className="text-muted-foreground leading-relaxed">
                {project.fullDescription}
              </p>
            </div>
          )}

          <div className="flex gap-3 flex-wrap pt-4">
            {project.liveUrl && (
              <Button onClick={() => window.open(project.liveUrl, '_blank')} data-testid="button-modal-live">
                <ExternalLink className="h-4 w-4 mr-2" />
                View Live Demo
              </Button>
            )}
            {project.githubUrl && (
              <Button 
                variant="outline" 
                onClick={() => window.open(project.githubUrl, '_blank')}
                data-testid="button-modal-github"
              >
                <Github className="h-4 w-4 mr-2" />
                View Code
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
