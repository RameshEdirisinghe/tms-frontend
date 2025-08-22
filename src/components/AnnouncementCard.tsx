import { Chip, Button } from "@heroui/react";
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
                    Event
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
                    <div className="flex items-center gap-2 text-gray2 text-xs">
                        <Users size={14} className="text-primary" />
                        <span>{announcement.teamId ? `Team ${announcement.teamId}` : "All Members"}</span>
                    </div>
                </div>

                <Button
                    size="sm"
                    className="!border !border-stroke rounded-lg bg-background3 hover:bg-background1 text-gray1 hover:text-white transition-colors"
                >
                    Mark as Read
                </Button>
            </div>
        </div>
    );
};

export default AnnouncementCard;
