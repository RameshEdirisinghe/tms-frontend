import { useEffect, useState } from "react";
import { getActivityLogsByUser } from "../services/activityLogsService";
import {Spinner} from "@heroui/react";

interface ActivityLogCardProps {
    refresh?: boolean;
}

const ActivityLogCard = ({ refresh }: ActivityLogCardProps) => {
    const [activityLogs, setActivityLogs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        try {
            const userId = localStorage.getItem("userId");
            if (userId) {
                const activityLogsData = await getActivityLogsByUser(userId);
                setActivityLogs(activityLogsData || []);
            }
        } catch (err) {
            console.error("Failed to fetch activity logs: ", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    useEffect(() => {
        if (refresh) fetchData();
    }, [refresh]);

    if (loading) {
        return <div className="w-full h-[650px] flex justify-center items-center">
            <Spinner color="primary" style={{ transform: "scale(1.5)" }} />
        </div>
    }

    if (activityLogs.length === 0) {
        return (
            <div className="w-full h-40 flex justify-center items-center text-gray2 text-sm border border-dashed border-stroke rounded-xl">
                No activity logs found. Start by adding one!
            </div>
        );
    }

    return (
        <div className="w-full flex flex-col gap-6">
            {activityLogs.map((log) => (
                <div
                    key={log._id}
                    className="w-full flex flex-row gap-4"
                >
                    {/* Left: Activity Info */}
                    <div className="w-2/3 bg-background3 border border-stroke rounded-2xl p-4 flex flex-col gap-3 shadow hover:shadow-lg transition-shadow">
                        {/* Header */}
                        <div className="flex justify-between items-center border-b border-stroke pb-3">
                            <div>
                                <p className="text-white text-base font-medium">
                                    {new Date(log.date).toLocaleDateString("en-US", {
                                        month: "short",
                                        day: "2-digit",
                                        year: "numeric",
                                    })}
                                </p>
                                <p className="text-gray2 text-sm">
                                    {log.projectId?.title || "General"}
                                </p>
                            </div>
                            <span className="text-xs text-gray2">
                {new Date(log.date).toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                })}
              </span>
                        </div>

                        {/* Tasks */}
                        <ul className="list-disc list-inside text-gray2 text-sm pl-2 space-y-1">
                            {log.tasks.map((task: string, i: number) => (
                                <li key={i}>{task}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Right: Performance */}
                    <div className="w-1/3 bg-background3 border border-stroke rounded-2xl p-4 flex flex-col gap-3 shadow hover:shadow-lg transition-shadow">
                        <div className="border-b border-stroke pb-3">
                            <p className="text-white text-base font-medium">Performance</p>
                            <p className="text-gray2 text-xs">Based on tasks & attendance</p>
                        </div>
                        {/* Placeholder for future metrics */}
                        <div className="flex-1 flex items-center justify-center text-gray2 text-sm italic">
                            Metrics coming soon...
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ActivityLogCard;
