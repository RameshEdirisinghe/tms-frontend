import React, { useEffect } from "react";
import { Select, SelectItem, DateRangePicker, Avatar, Input, Textarea } from "@heroui/react";
import { parseDate } from "@internationalized/date";

interface User {
  id: number;
  fullName: string;
  username: string;
  email: string;
  avatar: string;
}

interface TaskFormState {
  title: string;
  description: string;
  users: User[];
  dateRange: {
    start: ReturnType<typeof parseDate>;
    end: ReturnType<typeof parseDate>;
  };
}

interface Task {
  id: string;
  name: string;
  description: string;
  status: string;
  users: { id: number }[];
  startDate: string;
  endDate: string;
  teamId: string;
}

interface TaskCardEditProps {
  editForm: TaskFormState;
  setEditForm: React.Dispatch<React.SetStateAction<TaskFormState>>;
  setTaskData: React.Dispatch<React.SetStateAction<Record<string, Task[]>>>;
  task: Task;
  setIsEditing: React.Dispatch<React.SetStateAction<boolean>>;
  members: User[];
}

const TaskCardEdit: React.FC<TaskCardEditProps> = ({
  editForm,
  setEditForm,
  setTaskData,
  task,
  setIsEditing,
  members,
}) => {
  // ✅ Pre-fill editForm with assigned task users when modal opens
  useEffect(() => {
    setEditForm((prev) => ({
      ...prev,
      users: members.filter((m) => task.users.some((u) => u.id === m.id)),
      dateRange: {
        start: parseDate(task.startDate),
        end: parseDate(task.endDate),
      },
    }));
  }, [task, members, setEditForm]);

  const handleUpdateTask = () => {
    if (!editForm.title || !editForm.users.length || !editForm.dateRange) {
      alert("Please fill all required fields");
      return;
    }

    setTaskData((prev) => {
      const newState = { ...prev };
      for (const col in newState) {
        newState[col] = newState[col].map((t) =>
          t.id === task.id
            ? {
                ...t,
                name: editForm.title,
                description: editForm.description,
                users: editForm.users.map((u) => ({ id: u.id })), // ✅ save selected users
                startDate: editForm.dateRange.start.toString(),
                endDate: editForm.dateRange.end.toString(),
              }
            : t
        );
      }
      return newState;
    });
    setIsEditing(false);
  };

  return (
    <div className="flex flex-col gap-3">
      <Input
        className="dark text-white"
        classNames={{
            inputWrapper: "!bg-background2 !border-1 !border-stroke !rounded-[12px]"
        }}
        placeholder="Task Name"
        type="text"
        value={editForm.title}
        onChange={(e) =>
          setEditForm({ ...editForm, title: e.target.value })
        }
      />
      {/* <textarea
        className="w-full p-2 text-sm border border-stroke rounded bg-background2 text-white min-h-[80px]"
        placeholder="Description"
        value={editForm.description}
        onChange={(e) => setEditForm({ ...editForm, description: e.target.value }) }
      /> */}
      <Textarea
        placeholder="Description"
        value={editForm.description}
        onChange={(e) => setEditForm({ ...editForm, description: e.target.value }) }
        minRows={3}
        className="dark"
        classNames={{
          inputWrapper: "!bg-background2 !border-1 !border-stroke !rounded-[12px]"
        }}
      />
      {/* ✅ Multi-select users */}
      <Select
        className="dark"
        classNames={{
            trigger: "bg-background2 text-white border-gray-600 py-2 hover:bg-background3",
            value: "flex items-center gap-2 overflow-x-auto scrollbar-hide",
            listbox: "bg-background3 text-white",
            popoverContent: "bg-background3 border-gray-600",
        }}
        items={members}
        label="Assigned to"
        selectionMode="multiple"
        selectedKeys={new Set(
          editForm.users.map((u) => u.id.toString()) // ✅ sync with editForm.users
        )}
        onSelectionChange={(keys) => {
          const selectedUsers = Array.from(keys)
            .map((k) => members.find((u) => u.id === Number(k)))
            .filter(Boolean) as User[];
          setEditForm((prev) => ({ ...prev, users: selectedUsers }));
        }}
        renderValue={(items) => {
          const visibleItems = items.slice(0, 1);
          const remainingItemsCount = items.length - visibleItems.length;
          return (
            <div className="flex items-center justify-center w-full gap-2">
              {visibleItems.map((item) => {
                const user = item.data;
                if (!user) return null;
                return (
                  <div key={user.id} className="flex items-center gap-2">
                    <Avatar radius="full" size="sm" src={user.avatar} />
                    <span className="text-sm truncate text-gray1">
                      {user.fullName}
                    </span>
                  </div>
                );
              })}
              {remainingItemsCount > 0 && (
                <span className="text-sm text-gray2">
                  +{remainingItemsCount} more
                </span>
              )}
            </div>
          );
        }}
      >
        {(user) => (
          <SelectItem key={user.id} textValue={user.fullName} className="dark" classNames={{wrapper: "hover:bg-background3"}}>
            <div className="flex items-center gap-2">
              <Avatar radius="full" size="sm" src={user.avatar} />
              <div className="flex flex-col min-w-0">
                <span className="text-sm truncate text-gray1">
                  {user.fullName}
                </span>
                <span className="text-xs text-gray2 truncate">
                  {user.email}
                </span>
              </div>
            </div>
          </SelectItem>
        )}
      </Select>

      <DateRangePicker
        isRequired
        aria-label="Task Date Range"
        label="Task Date Range"
        value={editForm.dateRange}
        onChange={(value) => {
          if (value) setEditForm({ ...editForm, dateRange: value });
        }}
        className="dark"
        classNames={{
            inputWrapper: "bg-background2",
            calendarContent: "dark",
            popoverContent: "dark"
        }}
      />

      <div className="flex gap-2 mt-1">
        <button
          className={`flex-1 px-3 py-2 text-sm text-white rounded ${
            editForm.title &&
            editForm.users.length &&
            editForm.dateRange
              ? "bg-primary hover:bg-primaryShade"
              : "bg-gray3 cursor-not-allowed"
          }`}
          disabled={
            !editForm.title || !editForm.users.length || !editForm.dateRange
          }
          onClick={handleUpdateTask}
        >
          Update Task
        </button>
        <button
          className="flex-1 px-3 py-2 text-sm text-white bg-gray3 rounded hover:bg-gray2"
          onClick={() => setIsEditing(false)}
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default TaskCardEdit;
