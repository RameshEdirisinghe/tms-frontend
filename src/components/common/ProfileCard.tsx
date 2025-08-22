import { useEffect, useState } from "react";
import { Avatar, AvatarGroup, Tooltip } from "@heroui/react";
import { User, Pencil } from "lucide-react";
import type { ProfileCardUser } from "../../layouts/UserLayout";
import { getProjectsByTeamId, type Project } from "../../services/projectService";
import ChangePasswordModal from "../ChangePasswordModal.tsx";

interface ProfileCardProps {
    user: ProfileCardUser;
    onEditImage?: () => void;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ user, onEditImage }) => {
    const [currentProject, setCurrentProject] = useState<Project | null>(null);
    const [loadingProject, setLoadingProject] = useState(false);
    const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);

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

    const UserAvatar = () => (
        <div className="relative w-[62px] h-[62px] group">
            {user.profilePic ? (
                <Avatar
                    src={user.profilePic}
                    radius="sm"
                    className="w-full h-full border-1 border-white"
                />
            ) : (
                <div className="w-full h-full border-1 border-white rounded-sm flex items-center justify-center bg-gray-500">
                    <User className="text-white" />
                </div>
            )}
            {onEditImage && (
                <button
                    onClick={onEditImage}
                    className="absolute bottom-0 right-0 w-6 h-6 flex items-center justify-center rounded-full bg-black/60 text-white opacity-0 group-hover:opacity-100 transition"
                >
                    <Pencil className="w-3.5 h-3.5" />
                </button>
            )}
        </div>
    );

    const TeamAvatars = () =>
        user.teamId?.members?.length ? (
            <AvatarGroup max={10} className="overflow-visible px-2">
                {user.teamId.members.map((member) => {
                    const firstName = member.fullName ? member.fullName.split(" ")[0] : "Unknown";

                    return (
                        <Tooltip
                            key={member._id}
                            classNames={{
                                content: "bg-background2 text-white px-3 rounded-md text-xs font-medium",
                            }}
                            color="default"
                            content={firstName}
                            placement="bottom"
                        >
                            <Avatar
                                src={member.profilePic || undefined}
                                name={member.fullName || "Unknown"}
                                className="cursor-pointer transition-transform duration-300 hover:translate-x-2 hover:scale-105 hover:z-50 relative"
                            />
                        </Tooltip>
                    );
                })}
            </AvatarGroup>
        ) : (
            <p className="text-[14px] text-white select-none">
                You haven't added any team members yet.
            </p>
        );

    const handlePasswordSave = (existingPassword: string, newPassword: string) => {
        console.log("Existing:", existingPassword, "New:", newPassword);
        alert("Password changed successfully!");
        setIsChangePasswordOpen(false);
    };

    return (
        <div className="w-[360px] h-[420px] rounded-2xl bg-primary p-6 flex flex-col gap-4 overflow-hidden">
            <div className="flex items-start gap-4">
                <UserAvatar />
                <div className="flex flex-col justify-start gap-1">
                    {/* Name with Pencil Icon */}
                    <div className="flex items-center gap-2">
                        <p className="text-[22px] font-semibold text-white leading-5 select-none">
                            {user.fullName || "Unknown User"}
                        </p>
                        <Tooltip
                            content="Change Password"
                            classNames={{
                                content: "bg-background2 text-white px-3 rounded-md text-xs font-medium",
                            }}
                            placement="top"
                        >
                            <button
                                onClick={() => setIsChangePasswordOpen(true)}
                                className="w-5 h-5 flex items-center justify-center text-white hover:text-blue-400 transition"
                            >
                                <Pencil className="w-4 h-4" />
                            </button>
                        </Tooltip>
                    </div>

                    <div className="flex flex-col gap-0">
                        <p className="text-[14px] text-white select-none">{user.jobRole || "-"}</p>
                        <p className="text-[14px] text-white select-none">
                            {user.position || "-"} ● {user.userId}
                        </p>
                    </div>
                </div>
            </div>

            <div className="flex flex-col gap-2 w-full">
                <p className="text-[16px] font-medium text-white select-none">
                    <strong>{user.teamId?.name}</strong> Members
                </p>
                <TeamAvatars />
            </div>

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
                                {currentProject.description ||
                                    "A short project description will appear here."}
                            </p>
                        </>
                    ) : (
                        <p className="px-4 py-2 text-white select-none">No project assigned yet.</p>
                    )}
                </div>
            )}

            {/* Change Password Modal */}
            <ChangePasswordModal
                isOpen={isChangePasswordOpen}
                onClose={() => setIsChangePasswordOpen(false)}
                onSave={handlePasswordSave}
            />
        </div>
    );
};

export default ProfileCard;
