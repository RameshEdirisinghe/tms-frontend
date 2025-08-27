import { useMemo } from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Spinner } from "@heroui/react";

ChartJS.register(ArcElement, Tooltip, Legend);

interface CombinedLog {
    _id?: string;
    date: string;
    tasks: string[];
    completionPercentage: number;
    projectId?: { title: string };
}

interface ActivityLogCardProps {
    logs: CombinedLog[];
    refresh?: boolean;
}

const ActivityLogCard = ({ logs }: ActivityLogCardProps) => {
    const isToday = (dateStr: string) => {
        const today = new Date();
        const date = new Date(dateStr);
        return (
            today.getFullYear() === date.getFullYear() &&
            today.getMonth() === date.getMonth() &&
            today.getDate() === date.getDate()
        );
    };

    if (!logs) {
        return (
            <div className="w-full h-[650px] flex justify-center items-center">
                <Spinner color="primary" style={{ transform: "scale(1.5)" }} />
            </div>
        );
    }

    return (
        <div className="w-full flex flex-col gap-6">
            {logs.map((log, index) => {
                const completionPercentage = log.completionPercentage;

                const data = useMemo(
                    () => ({
                        labels: ["Completed", "Remaining"],
                        datasets: [
                            {
                                data: [
                                    completionPercentage,
                                    100 - completionPercentage,
                                ],
                                backgroundColor: ["#047857", "#2A2A2A"],
                                borderWidth: 0,
                            },
                        ],
                    }),
                    [completionPercentage]
                );

                const options = useMemo(
                    () => ({
                        cutout: "80%",
                        plugins: {
                            tooltip: { enabled: false },
                            legend: { display: false },
                        },
                        maintainAspectRatio: false,
                    }),
                    []
                );

                return (
                    <div
                        key={`${log._id || log.date}-${index}`}
                        className="w-full flex flex-row gap-4"
                    >
                        {/* Left: Activity Info */}
                        <div className="w-2/3 bg-background3 border border-stroke rounded-2xl p-4 flex flex-col gap-3 shadow hover:shadow-lg transition-shadow min-h-[150px]">
                            <div className="flex justify-between items-center border-b border-stroke pb-3">
                                <div>
                                    <p className="text-white text-base font-medium">
                                        {new Date(log.date).toLocaleDateString(
                                            "en-US",
                                            {
                                                month: "short",
                                                day: "2-digit",
                                                year: "numeric",
                                            }
                                        )}
                                    </p>
                                    <p className="text-gray2 text-sm">
                                        {log.projectId?.title || "General"}
                                    </p>
                                </div>
                                <span className="text-xs text-gray2">
                                    {new Date(log.date).toLocaleTimeString(
                                        "en-US",
                                        { hour: "2-digit", minute: "2-digit" }
                                    )}
                                </span>
                            </div>
                            <ul className="list-disc list-inside text-gray2 text-sm pl-2 space-y-1 flex-1">
                                {log.tasks.length > 0 ? (
                                    log.tasks.map((task, i) => (
                                        <li key={i}>{task}</li>
                                    ))
                                ) : (
                                    <li className="text-gray2 text-sm italic">
                                        No tasks logged
                                    </li>
                                )}
                            </ul>
                        </div>

                        {/* Right: Performance */}
                        <div className="w-1/3 bg-background3 border border-stroke rounded-2xl p-4 flex flex-col gap-3 shadow hover:shadow-lg transition-shadow">
                            <div className="border-b border-stroke pb-3">
                                <p className="text-white text-base font-medium">
                                    Performance
                                </p>
                                <p className="text-gray2 text-xs">
                                    Based on tasks & attendance
                                </p>
                            </div>

                            <div className="flex-1 flex items-center justify-center relative w-full">
                                <Doughnut data={data} options={options} />
                                <div className="absolute inset-0 flex items-center justify-center text-white text-center">
                                    {isToday(log.date) &&
                                    completionPercentage === 0 ? (
                                        <span className="text-sm italic text-gray-300">
                                            Still calculating
                                        </span>
                                    ) : (
                                        <span className="text-2xl font-bold">
                                            {completionPercentage}%
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default ActivityLogCard;
