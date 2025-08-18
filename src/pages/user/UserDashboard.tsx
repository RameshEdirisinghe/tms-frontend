// File: src/pages/user/Dashboard.tsx
// import { teamAvatars } from '../../components/common/ProfileCard'; // Import only teamAvatars
import React, { useEffect, useState } from 'react';
import ActivityGrid from '../../components/ActivityGrid';
import KanbanBoard from '../../components/KanbanBoard';


const UserDashboard = () => {
  const [isTabActive, setIsTabActive] = useState(document.visibilityState === 'visible')

  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsTabActive(document.visibilityState === 'visible');
      console.log(`Tab is now ${document.visibilityState === 'visible' ? 'active' : 'inactive'}`);
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  const activityData = Array(365).fill(0);
  activityData[0] = 1; // Jan 1st: Low activity
  activityData[1] = 2; // Jan 2nd: Moderate activity
  activityData[10] = 3; // Jan 11th: High activity
  activityData[20] = 4; // Jan 21st: Very high activity
  activityData[100] = 2;

  return (
    <div className="w-full h-full flex flex-col justify-start items-center gap-2">
      <ActivityGrid activityData={activityData} />
      {/* <h5 className="text-white">Tab is {isTabActive ? 'Active' : 'Inactive'}</h5> */}
      <div className="text-white font-bold mb-1"></div>
      <KanbanBoard /> 
    </div>
  );
};

export default UserDashboard
