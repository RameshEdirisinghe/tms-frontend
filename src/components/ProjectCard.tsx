import {Chip, Avatar, AvatarGroup, Tooltip} from '@heroui/react';
import type {Project} from '../services/projectService';

const ProjectCard = ({project}: { project: Project }) => {
    const formatDate = (dateString: string | undefined) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: '2-digit',
            year: 'numeric',
        });
    };

    return (
        <div
            className="w-full h-auto bg-background3 border border-stroke rounded-2xl flex flex-col justify-start items-center p-4 gap-4 shadow hover:shadow-lg transition-shadow">
            {/* Header */}
            <div className="w-full flex flex-row justify-between items-center border-b border-stroke pb-4">
                <p className="text-white text-[16px] font-medium">{project.title}</p>
                <Chip variant="flat" className="bg-primary text-white">
                    {project.status || 'Ongoing'}
                </Chip>
            </div>

            {/* Description */}
            <p className="w-full text-gray2 text-sm text-left">
                {project.description || 'No description available.'}
            </p>

            {/* Meta info + Assigned users */}
            <div className="w-full flex flex-row justify-between items-start text-gray2 text-sm mt-2">
                {/* Left: Assigned date & Teams */}
                <div className="flex flex-col gap-1">
                    <p>Assigned: {formatDate(project.assignedAt)}</p>
                    <p>
                        Teams:{' '}
                        {project.teams && project.teams.length > 0
                            ? project.teams.map((t) => t.name).join(', ')
                            : 'N/A'}
                    </p>
                </div>

                {/* Right: Assigned users avatars */}
                <div className="flex items-center">
                    {project.users && project.users.length > 0 ? (
                        <AvatarGroup max={4}>
                            {project.users.map((user) => {
                                const firstName = user.fullName.split(' ')[0]; // first name
                                const userTeams =
                                    project.teams && project.teams.length > 0
                                        ? project.teams.map((t) => t.name).join(', ')
                                        : 'No team';
                                const tooltipText = `${firstName} - ${userTeams}`;

                                return (
                                    <Tooltip
                                        key={user._id}
                                        content={tooltipText}
                                        classNames={{
                                            content: 'bg-background2 text-white px-3 rounded-md text-xs font-medium',
                                        }}
                                        placement="top"
                                    >
                                        <Avatar
                                            src={user.profilePic}
                                            alt={user.fullName}
                                            title=""
                                            size="sm"
                                        />
                                    </Tooltip>
                                );
                            })}
                        </AvatarGroup>
                    ) : (
                        <p className="text-gray2 text-[14px] font-normal">No users assigned</p>
                    )}
                </div>

            </div>


        </div>
    );
};

export default ProjectCard;
