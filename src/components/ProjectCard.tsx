import { Chip, Avatar, AvatarGroup } from '@heroui/react';
import type { Project } from '../services/projectService';

const ProjectCard = ({ project }: { project: Project }) => {
  const formatDate = (dateString: string | undefined) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    });
  };

  return (
    <div className="w-full h-auto bg-background3 border-1 border-stroke rounded-[16px] flex flex-col justify-start items-center p-4 gap-4">
      <div className="w-full h-auto flex flex-row justify-between items-center border-b-1 border-stroke pb-4">
        <p className="text-white text-[16px] font-normal">{project.title}</p>
        <Chip
          color={project.status === 'Completed' ? 'success' : 'secondary'}
          variant="flat"
          className="dark"
        >
          {project.status || 'Ongoing'}
        </Chip>
      </div>
      <p className="text-gray2 text-[16px] font-normal text-left">
        {project.description || 'No description available.'}
      </p>
      <div className="w-full h-auto flex flex-row justify-between items-start">
        <div className="w-auto h-auto flex flex-col justify-center items-start text-gray2 text-[14px] font-normal">
          <p>Assigned: {formatDate(project.assignedAt)}</p>
          <p>Completed: {formatDate(project.completedAt)}</p>
          <p>
            Team: {project.teams?.[0]?.name || 'N/A'}
            {project.teams && project.teams.length > 1 && (
              <span> (+{project.teams.length - 1} more)</span>
            )}
          </p>
          <p>Supervisor: {project.teams?.[0]?.supervisorId?.fullName || 'N/A'}</p>
        </div>
        <AvatarGroup max={4}>
          {(project.users?.length ?? 0) > 0 ? (
            (project.users ?? []).map((user) => (
              <Avatar
                key={user._id}
                src={`https://i.pravatar.cc/150?u=${user._id}`}
                alt={user.fullName}
                title={user.fullName}
              />
            ))
          ) : (
            <p className="text-gray2 text-[14px] font-normal">No users assigned</p>
          )}
        </AvatarGroup>
      </div>
    </div>
  );
};

export default ProjectCard;