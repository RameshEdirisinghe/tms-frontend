import { useEffect, useState } from "react";
import ActivityLogCard from "../../components/ActivityLogCard";
import AddActivityModal from "../../components/AddActivityModal";
import { getActivityLogsByUser } from "../../services/activityLogsService";

const ActivityLog = () => {
    const [openModal, setOpenModal] = useState(false);
    const [refreshLogs, setRefreshLogs] = useState(false);
    const [canAddLog, setCanAddLog] = useState(false);
    const [altMessage, setAltMessage] = useState<string | null>(null);

    const checkLogEligibility = async () => {
        try {
            const userId = localStorage.getItem("userId");
            if (!userId) return;

            const logs = await getActivityLogsByUser(userId);

            const today = new Date().toDateString();
            const hasTodayLog = logs?.some(
                (log: any) => new Date(log.date).toDateString() === today
            );

            const now = new Date();
            const start = new Date();
            start.setHours(16, 40, 0, 0); // 4:40 PM
            const end = new Date();
            end.setHours(17, 10, 0, 0); // 5:10 PM

            const withinTimeWindow = now >= start && now <= end;

            if (hasTodayLog) {
                setCanAddLog(false);
                setAltMessage("You can add one log per day.");
            } else if (!withinTimeWindow) {
                setCanAddLog(false);
                setAltMessage("You can log between 4:40 and 5:10 PM.");
            } else {
                setCanAddLog(true);
                setAltMessage(null);
            }
        } catch (err) {
            console.error("Error checking log eligibility:", err);
        }
    };

    useEffect(() => {
        checkLogEligibility();

        const interval = setInterval(checkLogEligibility, 60 * 1000);
        return () => clearInterval(interval);
    }, [refreshLogs]);

    const handleActivityAdded = () => {
        setOpenModal(false);
        setRefreshLogs((prev) => !prev);
    };

    return (
        <div className="w-full h-full bg-background2 rounded-2xl border border-stroke text-white p-4 flex flex-col gap-6">
            {/* Header */}
            <div className="flex flex-col items-end gap-1">
                <div className="flex flex-row justify-between items-center w-full">
                    <div>
                        <h2 className="text-xl font-semibold text-white">Activity Log</h2>
                        <p className="text-sm text-gray2">View all your activities here</p>
                    </div>
                    <button
                        className={`px-4 py-3 text-sm font-medium rounded-xl transition-colors ${
                            canAddLog
                                ? "bg-primary text-white hover:bg-primaryShade"
                                : "bg-gray3 text-gray2 cursor-not-allowed"
                        }`}
                        onClick={() => canAddLog && setOpenModal(true)}
                        disabled={!canAddLog}
                    >
                        + New Log
                    </button>
                </div>
                {altMessage && (
                    <p className="text-xs text-gray2 italic">{altMessage}</p>
                )}
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto">
                <ActivityLogCard refresh={refreshLogs} />
            </div>

            <AddActivityModal
                open={openModal}
                onClose={() => setOpenModal(false)}
                onActivityAdded={handleActivityAdded}
            />
        </div>
    );
};

export default ActivityLog;
