import { useEffect, useState } from "react";
import { Avatar, AvatarGroup } from "@heroui/react";
import { User } from "lucide-react";
import type { ProfileCardUser } from "../../layouts/UserLayout";
import { getProjectsByTeamId, type Project } from "../../services/projectService";

interface ProfileCardProps {
    user: ProfileCardUser;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ user }) => {
    const [currentProject, setCurrentProject] = useState<Project | null>(null);

    useEffect(() => {
        const fetchProject = async () => {
            if (user.teamId) {
                try {
                    const projects = await getProjectsByTeamId(user.teamId);
                    if (projects.length > 0) {
                        setCurrentProject(projects[0]); // Set first project as current
                    }
                } catch (error) {
                    console.error("Failed to fetch projects:", error);
                }
            }
        };

        fetchProject();
    }, [user.teamId]);

    return (
        <div className="w-full h-auto rounded-[16px] bg-primary p-6 gap-4 flex flex-col justify-start items-start">
            {/* User Info */}
            <div className="w-full h-auto flex flex-row justify-start items-start gap-4">
                {user.profilePic ? (
                    <Avatar
                        className="w-[55px] h-[55px] border-1 border-white"
                        radius="sm"
                        src={user.profilePic}
                    />
                ) : (
                    <div className="w-[55px] h-[55px] border-1 border-white rounded-sm flex justify-center items-center bg-gray-500">
                        <User className="text-white" />
                    </div>
                )}

                <div className="w-auto h-auto flex flex-col justify-start items-start gap-2">
                    <p className="text-[22px] font-semibold text-white select-none text-center leading-5">
                        {user.fullName}
                    </p>
                    <div className="w-auto h-auto flex flex-col justify-start items-start gap-0">
                        <p className="text-[14px] font-regular text-white select-none text-center">
                            {user.jobRole}
                        </p>
                        <p className="text-[14px] font-regular text-white select-none text-center">
                            {user.position}
                        </p>
                    </div>
                </div>
            </div>

            {/* Team Members */}
            <div className="w-full h-auto flex flex-col justify-start items-start gap-2">
                <p className="text-[16px] font-medium text-white select-none text-center">
                    Team Members
                </p>
                {user.teamId ? (
                    <AvatarGroup max={10}>
                        <Avatar src="https://i.pravatar.cc/150?u=a042581f4e29026024d" />
                        <Avatar src="https://i.pravatar.cc/150?u=a04258a2462d826712d" />
                    </AvatarGroup>
                ) : (
                    <p className="text-[14px] font-regular text-white select-none text-center">
                        You didn't add a team yet
                    </p>
                )}
            </div>

            {/* Current Project */}
            {user.teamId && currentProject && (
                <div className="w-full h-auto bg-primaryShade rounded-[16px] flex flex-col justify-start items-start gap-1 pb-6">
                    <p className="w-full text-start text-[16px] font-normal text-white select-none p-4 border-b-1 border-primary">
                        Current Project
                    </p>
                    <p className="w-full text-start text-[16px] font-semibold text-white select-none px-4 py-2">
                        {currentProject.title}
                    </p>
                    <p className="w-full text-start text-[16px] font-normal text-gray1 select-none px-4 py-0">
                        {currentProject.description || "A short project description will appear here"}
                    </p>
                </div>
            )}
        </div>
    );
};

export default ProfileCard;
