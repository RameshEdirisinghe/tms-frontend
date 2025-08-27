import { getKanbanItemsByTeam } from "../services/kanbanService";

  // Check Assigned By
    export const checkAssignedBy = async () => {
      const storedTeamId = localStorage.getItem('teamid');
      const storedUserId = localStorage.getItem('userId');
    try {
      const team = await getKanbanItemsByTeam(storedTeamId);
      if (team && Array.isArray(team)) {
        console.log("returned Team",team);
        
        const isAssignByMe = team.some((team) => team.assignedBy?._id === storedUserId);
        console.log("Assign by me?", isAssignByMe);

        return isAssignByMe;                
      }
    } catch (error) {
      console.error("assigned check error", error);
      return false;
    }
  };
