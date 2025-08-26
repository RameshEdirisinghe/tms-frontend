import {useEffect, useState} from "react";
import ActivityLogCard from "../../components/ActivityLogCard";
import AddActivityModal from "../../components/AddActivityModal";
import {getActivityLogsByUser} from "../../services/activityLogsService";
import {getPlatformScoresByUser} from "../../services/PlatformScore.ts";
import {Spinner} from "@heroui/react";

const ActivityLog = () => {
    const [openModal, setOpenModal] = useState(false);
    const [refreshLogs, setRefreshLogs] = useState(false);
    const [canAddLog, setCanAddLog] = useState(false);
    const [altMessage, setAltMessage] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [combinedLogs, setCombinedLogs] = useState<any[]>([]);

    const getDateKey = (dateStr: string) => {
        const d = new Date(dateStr);
        return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
    };

    const isWeekend = (dateStr: string) => {
        const d = new Date(dateStr);
        const day = d.getDay();
        return day === 0 || day === 6;
    };

    const fetchLogsAndScores = async () => {
        setLoading(true);
        try {
            const userId = localStorage.getItem("userId");
            if (!userId) return;

            const [logs, scores] = await Promise.all([
                getActivityLogsByUser(userId),
                getPlatformScoresByUser(userId)
            ]);

            console.log("Logs from API:", logs);
            console.log("Scores from API:", scores);

            const combinedMap: { [date: string]: any } = {};

            (scores || []).forEach((score: any) => {
                const key = getDateKey(score.date);
                if (!combinedMap[key]) {
                    combinedMap[key] = {
                        date: score.date,
                        tasks: [],
                        completionPercentage: score.performancePercentage ?? 0,
                    };
                } else {
                    combinedMap[key].completionPercentage =
                        score.performancePercentage ?? combinedMap[key].completionPercentage;
                }
            });

            (logs || []).forEach((log: any) => {
                const key = getDateKey(log.date);
                if (!combinedMap[key]) {
                    combinedMap[key] = {
                        _id: log._id,
                        date: log.date,
                        tasks: log.tasks || [],
                        completionPercentage: log.performance ?? 75,
                        projectId: log.projectId,
                    };
                } else {
                    combinedMap[key].tasks = [
                        ...(combinedMap[key].tasks || []),
                        ...(log.tasks || [])
                    ];
                    combinedMap[key].completionPercentage = log.performance ?? combinedMap[key].completionPercentage;
                    combinedMap[key]._id = log._id;
                    combinedMap[key].projectId = log.projectId;
                }
            });

            const combinedArray = Object.values(combinedMap)
                .filter(item => !isWeekend(item.date))
                .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

            console.log("Combined Logs + Scores (Weekdays only):", combinedArray);

            setCombinedLogs(combinedArray);
        } catch (err) {
            console.error("Error fetching logs or scores:", err);
        } finally {
            setLoading(false);
        }
    };

    const checkLogEligibility = async () => {
        setLoading(true);
        try {
            await fetchLogsAndScores();

            const todayStr = new Date().toDateString();
            const now = new Date();

            const todayLog = combinedLogs.find(
                log => new Date(log.date).toDateString() === todayStr
            );

            const start = new Date(); start.setHours(16, 40, 0, 0);
            const end = new Date(); end.setHours(17, 10, 0, 0);
            const withinTimeWindow = now >= start && now <= end;

            if (todayLog && todayLog.completionPercentage === 0 && now < new Date(todayStr + 'T17:15:00')) {
                setCanAddLog(false);
                setAltMessage("Performance score is calculating...");
            }

            else if (todayLog) {
                setCanAddLog(false);
                setAltMessage("You can add one log per day.");
            }
            else if (!withinTimeWindow) {
                setCanAddLog(false);
                setAltMessage("You can log between 4:40 and 5:10 PM.");
            }
            else {
                setCanAddLog(true);
                setAltMessage(null);
            }

        } catch (err) {
            console.error("Error checking log eligibility:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        checkLogEligibility();
        const interval = setInterval(checkLogEligibility, 60 * 1000);
        return () => clearInterval(interval);
    }, [refreshLogs]);

    const handleActivityAdded = () => {
        setOpenModal(false);
        setRefreshLogs(prev => !prev);
    };

    return (
        <div
            className="w-full h-full bg-background2 rounded-2xl border border-stroke text-white p-4 flex flex-col gap-6">
            {/* Header */}
            <div className="flex flex-col items-end gap-1">
                <div className="flex flex-row justify-between items-center w-full">
                    <div>
                        <h2 className="text-xl font-semibold text-white">Activity Log</h2>
                        <p className="text-sm text-gray2">View all your activities here</p>
                    </div>
                    <button
                        className={`px-4 py-3 text-sm font-medium rounded-xl transition-colors ${
                            canAddLog ? "bg-primary text-white hover:bg-primaryShade" : "bg-gray3 text-gray2 cursor-not-allowed"
                        }`}
                        onClick={() => canAddLog && setOpenModal(true)}
                        disabled={!canAddLog}
                        title={altMessage || undefined}
                    >
                        + New Log
                    </button>
                </div>
                {altMessage && <p className="text-xs text-gray2 italic">{altMessage}</p>}
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto">
                {loading ? (
                    <div className="w-full h-[650px] flex justify-center items-center">
                        <Spinner color="primary" style={{transform: 'scale(1.5)'}}/>
                    </div>
                ) : combinedLogs.length === 0 ? (
                    <div
                        className="w-full h-40 flex justify-center items-center text-gray2 text-sm border border-dashed border-stroke rounded-xl">
                        No activity logs found. Start by adding your first log!
                    </div>
                ) : (
                    <ActivityLogCard logs={combinedLogs} refresh={refreshLogs}/>
                )}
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
