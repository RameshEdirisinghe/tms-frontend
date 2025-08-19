import { useEffect } from "react";
import ActivityGrid from '../../components/ActivityGrid'
import KanbanBoard from '../../components/KanbanBoard';
import { getKanbanItemsByTeam } from "../../services/kanbanService.ts";
import { getCurrentUser } from "../../services/userService.ts";
import { getPlatformScoresByUser } from "../../services/PlatformScore.ts";

const UserDashboard = () => {
    const activityData = Array(365).fill(0);
    activityData[0] = 1;
    activityData[1] = 2;
    activityData[10] = 3;
    activityData[20] = 4;
    activityData[100] = 2;

    useEffect(() => {
        const fetchData = async () => {
            try {
                const user = await getCurrentUser();
                console.log("Current user:", user);

                if (user.teamId?._id) {
                    const items = await getKanbanItemsByTeam(user.teamId._id);
                    console.log("Kanban items:", items);
                } else {
                    console.warn("User has no teamId, skipping Kanban fetch.");
                }

                if (user._id) {
                    const performance = await getPlatformScoresByUser(user._id);
                    console.log("Activity logs:", performance);
                }
            } catch (err) {
                console.error("Error fetching data:", err);
            }
        };

        fetchData();
    }, []);

    return (
        <div className="w-full h-full flex flex-col justify-start items-center gap-2">
            <ActivityGrid activityData={activityData} />
            <div className="text-white font-bold mb-1"></div>
            <KanbanBoard />
        </div>
    );
};

export default UserDashboard;
