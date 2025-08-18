import { useEffect, useState } from "react";
import { Avatar, AvatarGroup, Tooltip } from "@heroui/react";
import { User } from "lucide-react";
import type { ProfileCardUser } from "../../layouts/UserLayout";
import { getProjectsByTeamId, type Project } from "../../services/projectService";

interface ProfileCardProps {
    user: ProfileCardUser;
}

type TeamMember = {
    _id: string;
    profilePic?: string;
    fullName: string;
};

const ProfileCard: React.FC<ProfileCardProps> = ({ user }) => {
    const [currentProject, setCurrentProject] = useState<Project | null>(null);
    const [loadingProject, setLoadingProject] = useState(false);

    useEffect(() => {
        const fetchProject = async () => {
            if (!user.teamId?._id) return;

            setLoadingProject(true);
            try {
                const projects = await getProjectsByTeamId(user.teamId._id);
                setCurrentProject(projects?.[0] || null);
            } catch (error) {
                console.error("Failed to fetch projects:", error);
            } finally {
                setLoadingProject(false);
            }
        };

        fetchProject();
    }, [user.teamId?._id]);

    return (
        <div className="w-full h-auto rounded-[16px] bg-primary p-6 flex flex-col gap-4">
            {/* User Info */}
            <div className="flex items-start gap-4">
                {user.profilePic ? (
                    <Avatar
                        src={user.profilePic}
                        radius="sm"
                        className="w-[55px] h-[55px] border-1 border-white"
                    />
                ) : (
                    <div className="w-[55px] h-[55px] border-1 border-white rounded-sm flex items-center justify-center bg-gray-500">
                        <User className="text-white" />
                    </div>
                )}

                <div className="flex flex-col justify-start gap-1">
                    <p className="text-[22px] font-semibold text-white leading-5 select-none">
                        {user.fullName}
                    </p>
                    <div className="flex flex-col gap-0">
                        <p className="text-[14px] text-white select-none">{user.jobRole}</p>
                        <p className="text-[14px] text-white select-none">{user.position}</p>
                    </div>
                </div>
            </div>

            {/* Team Members */}
            <div className="flex flex-col gap-2 w-full">
                <p className="text-[16px] font-medium text-white select-none">Team Members</p>

                {user.teamId?.members?.length ? (
                    <AvatarGroup max={10} className="overflow-visible">
                        {user.teamId.members.map((member: TeamMember) => (
                            <Tooltip
                                key={member._id}
                                content={member.fullName}
                                placement="bottom"
                                className="bg-gray-900 text-white text-xs"
                            >
                                <Avatar
                                    src={member.profilePic || undefined}
                                    name={member.fullName}
                                    className="cursor-pointer"
                                />
                            </Tooltip>
                        ))}
                    </AvatarGroup>
                ) : (
                    <p className="text-[14px] text-white select-none">
                        You haven't added any team members yet.
                    </p>
                )}
            </div>

            {/* Current Project */}
            {user.teamId && (
                <div className="w-full bg-primaryShade rounded-[16px] flex flex-col gap-1 pb-6">
                    <p className="w-full text-start text-[16px] font-normal text-white select-none p-4 border-b-1 border-primary">
                        Current Project
                    </p>
                    {loadingProject ? (
                        <p className="px-4 py-2 text-white">Loading project...</p>
                    ) : currentProject ? (
                        <>
                            <p className="px-4 py-2 text-[16px] font-semibold text-white select-none">
                                {currentProject.title}
                            </p>
                            <p className="px-4 py-0 text-[16px] font-normal text-gray1 select-none">
                                {currentProject.description || "A short project description will appear here."}
                            </p>
                        </>
                    ) : (
                        <p className="px-4 py-2 text-white select-none">No project assigned yet.</p>
                    )}
                </div>
            )}
        </div>
    );
};

export default ProfileCard;
