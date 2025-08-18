import ActivityGrid from '../../components/ActivityGrid'
import KanbanBoard from '../../components/KanbanBoard';


const UserDashboard = () => {
  const activityData = Array(365).fill(0);
  activityData[0] = 1; // Jan 1st: Low activity
  activityData[1] = 2; // Jan 2nd: Moderate activity
  activityData[10] = 3; // Jan 11th: High activity
  activityData[20] = 4; // Jan 21st: Very high activity
  activityData[100] = 2;

  return (
    <div className="w-full h-full flex flex-col justify-start items-center gap-2">
      <ActivityGrid activityData={activityData} />
      <div className="text-white font-bold mb-1"></div>
      <KanbanBoard /> 
    </div>
  );
};

export default UserDashboard
