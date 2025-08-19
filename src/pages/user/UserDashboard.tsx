import { useEffect, useState } from "react";
import ActivityGrid from "../../components/ActivityGrid";
import KanbanBoard, {type Task } from "../../components/KanbanBoard";
import { getKanbanItemsByTeam } from "../../services/kanbanService.ts";
import { getCurrentUser } from "../../services/userService.ts";
import {getPlatformScoresByUser} from "../../services/PlatformScore.ts";

const UserDashboard = () => {
    const [kanbanItems, setKanbanItems] = useState<Task[]>([]);
    const [activityData, setActivityData] = useState<[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const user = await getCurrentUser();

                if (user.teamId?._id) {
                    const items = await getKanbanItemsByTeam(user.teamId._id);
                    setKanbanItems(items);
                    const performance = await getPlatformScoresByUser(user._id)
                    setActivityData(performance);
                    console.log(performance);
                } else {
                    console.warn("User has no teamId, skipping Kanban fetch.");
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
            <KanbanBoard kanbanItems={kanbanItems}/>
        </div>
    );
};

export default UserDashboard;
