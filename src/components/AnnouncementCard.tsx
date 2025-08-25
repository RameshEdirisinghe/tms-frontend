import { Chip } from "@heroui/react";
import { Calendar, Users } from "lucide-react";
import type { Announcement } from "../services/announcementService";

interface AnnouncementCardProps {
    announcement: Announcement;
}

const AnnouncementCard: React.FC<AnnouncementCardProps> = ({ announcement }) => {
    const formattedDate = announcement.createdAt
        ? new Date(announcement.createdAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
        })
        : "N/A";

    return (
        <div className="w-full bg-background3 border border-stroke rounded-2xl p-5 flex flex-col gap-4 shadow-md hover:shadow-lg transition-shadow duration-200">
            {/* Header */}
            <div className="w-full flex justify-between items-center border-b border-stroke pb-3">
                <h3 className="text-white text-lg font-semibold truncate">
                    {announcement.title}
                </h3>
                <Chip
                    color="secondary"
                    variant="flat"
                    size="sm"
                    className="!bg-primary !text-white"
                >
                    {announcement.type}
                </Chip>
            </div>

            {/* Description */}
            <p className="text-gray2 text-sm leading-relaxed">
                {announcement.description}
            </p>

            {/* Footer */}
            <div className="w-full flex justify-between items-center">
                <div className="flex flex-col text-left gap-1">
                    <div className="flex items-center gap-2 text-gray2 text-xs">
                        <Calendar size={14} className="text-primary" />
                        <span>{formattedDate}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AnnouncementCard;
