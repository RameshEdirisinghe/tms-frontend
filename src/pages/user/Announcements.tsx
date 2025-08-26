import { useEffect, useState } from "react";
import AnnouncementCard from "../../components/AnnouncementCard";
import { announcementService, type Announcement } from "../../services/announcementService";
import { getCurrentUser } from "../../services/userService";
import { Spinner } from "@heroui/react";

const Announcements = () => {
    const [announcements, setAnnouncements] = useState<Announcement[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAnnouncements = async () => {
            try {
                const userId = localStorage.getItem("userId");
                if (!userId) {
                    console.error("No userId found in localStorage");
                    setLoading(false);
                    return;
                }

                const user = await getCurrentUser();

                const teamId = user?.teamId?._id;
                if (!teamId) {
                    console.error("User has no teamId");
                    setLoading(false);
                    return;
                }

                const data = await announcementService.findAllByTeamId(teamId);
                setAnnouncements(data);
            } catch (error) {
                console.error("Failed to fetch announcements:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchAnnouncements();
    }, []);

    return (
        <div className="w-full h-full bg-background2 rounded-[16px] border border-stroke text-white p-4 gap-4 flex flex-col justify-start items-start">
            {/* Header */}
            <div className="w-full h-auto flex flex-col justify-center items-start">
                <p className="text-white text-[18px] font-semibold">Announcements</p>
                <p className="text-gray2 text-[14px] font-normal">
                    View all your announcements here
                </p>
            </div>

            {/* Content */}
            <div className="w-full flex flex-col items-center gap-4">
                {loading ? (
                    <div className="w-full h-[650px] flex justify-center items-center">
                        <Spinner color="primary" style={{ transform: 'scale(1.5)' }} />
                    </div>
                ) : announcements.length > 0 ? (
                    announcements.map((announcement) => (
                        <AnnouncementCard key={announcement.id} announcement={announcement} />
                    ))
                ) : (
                    <div className="w-full h-40 flex justify-center items-center text-gray2 text-sm border border-dashed border-stroke rounded-xl">
                        No announcements found.
                    </div>
                )}
            </div>
        </div>
    );
};

export default Announcements;
