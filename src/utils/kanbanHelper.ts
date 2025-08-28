import { getKanbanItemById, getKanbanItemsByTeam } from "../services/kanbanService";

  // Check Assigned By
    export const checkAssignedBy = async (taskId) => {

      console.log("task id", taskId);
      
      const storedTeamId = localStorage.getItem('teamid');
      const storedUserId = localStorage.getItem('userId');
    try {
      const team = await getKanbanItemById(taskId);
      if (team) {
        console.log("returned Team",team);
        
        const isAssignByMe = team.assignedBy?._id === storedUserId;
        console.log("Assign by me?", isAssignByMe);

        return isAssignByMe;                
      }
    } catch (error) {
      console.error("assigned check error", error);
      return false;
    }
  };
