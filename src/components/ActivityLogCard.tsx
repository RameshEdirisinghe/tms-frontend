import { Chip } from "@heroui/react";
import { useEffect, useState } from "react";
import { getActivityLogsByUser } from "../services/activityLogsService";

const ActivityLogCard = ({onActivityAdded}) => {
  const [activityLogs, setActivityLogs] = useState([]);

  const fetchData = async () => {
      try {
        const userId = localStorage.getItem("userId");
        if (userId) {
          const activityLogsData = await getActivityLogsByUser(userId);
          setActivityLogs(activityLogsData || []);
        }
      } catch (errr) {
        console.error("failed to Fetch Data: ", errr);
      }
    };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (onActivityAdded) {
      fetchData();
    }
  }, [onActivityAdded]);

  return (
    <div className="w-full h-auto flex flex-col gap-6">
      {activityLogs.map((log) => (
        <div
          key={log._id}
          className="w-full h-auto flex flex-row justify-between items-stretch gap-4"
        >
          {/* Left Card */}
          <div className="w-2/3 h-auto bg-background3 border-1 border-stroke rounded-[16px] flex flex-col justify-start items-center p-4 gap-4">
            <div className="w-full h-auto flex flex-row justify-between items-center border-b-1 border-stroke pb-4">
              <div className="w-auto h-full flex flex-col justify-start items-start gap-0">
                {/* Format the date */}
                <p className="text-white text-[16px] font-normal">
                  {new Date(log.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "2-digit",
                    year: "numeric",
                  })}
                </p>
                <p className="text-gray2 text-[14px] font-normal">
                  {log.projectId?.title}
                </p>
              </div>
              {/* Example: add status later if available */}
              {/* <Chip color="warning" variant="flat">In Review</Chip> */}
            </div>

            {/* Tasks list */}
            <div className="w-full h-auto flex flex-col justify-start items-start gap-2 pl-4 pb-2">
              {log.tasks.map((task, i) => (
                <li
                  key={i}
                  className="text-gray2 text-[16px] font-normal"
                >
                  {task}
                </li>
              ))}
            </div>
          </div>

          {/* Right Card */}
          <div className="w-1/3 bg-background3 border-1 border-stroke rounded-[16px] p-4 flex flex-col">
            <div className="w-full h-auto flex flex-row justify-between items-center border-b-1 border-stroke pb-4">
              <div className="w-auto h-full flex flex-col justify-start items-start gap-0">
                <p className="text-white text-[16px] font-normal">
                  Performance
                </p>
                <p className="text-gray2 text-[14px] font-normal">
                  Depends on tasks and attendance
                </p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ActivityLogCard;
