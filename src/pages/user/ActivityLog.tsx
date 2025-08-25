import { useState } from "react";
import ActivityLogCard from "../../components/ActivityLogCard";
import AddActivityModal from "../../components/AddActivityModal";

const ActivityLog = () => {
  const [openModal, setOpenModal] = useState(false);

  const handleActivityAdded = () => {
    // This will be passed to ActivityLogCard to refresh data
    setOpenModal(false); // Close modal after save
  };

  return (
    <div className="w-full min-h-[calc(100vh-2rem)]  bg-background2 rounded-[16px] border border-stroke text-white p-4 gap-4 flex flex-col justify-between">
      {/* Header */}
      <div className="flex flex-row justify-between items-center">
        <div>
          <h2 className="text-lg font-semibold text-white">Activity Log</h2>
          <p className="text-sm text-gray2">View yor all activities here</p>
        </div>
        <button className="px-4 py-3 text-sm font-medium text-white bg-primary rounded-xl hover:bg-primaryShade"
        onClick={() => setOpenModal(true)}>
          + Add Activity Log
        </button>
      </div>
      {/* Content */}
      <div className="w-full h-auto flex flex-col justify-start items-center gap-4 overflow-y-auto">
        <ActivityLogCard onActivityAdded={handleActivityAdded} />
      </div>

      <AddActivityModal open={openModal} onClose={() => setOpenModal(false)} onActivityAdded={handleActivityAdded}/>
    </div>
  );
};

export default ActivityLog;
