/* eslint-disable prettier/prettier */
import React, { useState, useCallback } from "react";
import {
  Select,
  SelectItem,
  DateRangePicker,
  Avatar,
  Button,
  Textarea,
  Input,
} from "@heroui/react";
import { parseDate } from "@internationalized/date";
import { updateKanbanItem } from "../services/kanbanService";
import type { User, Task, TaskFormState, ColumnType } from "./KanbanBoard";

interface TaskCardEditProps {
  editForm: TaskFormState;
  setEditForm: React.Dispatch<React.SetStateAction<TaskFormState>>;
  setTaskData: React.Dispatch<React.SetStateAction<Record<ColumnType, Task[]>>>;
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
  const [loading, setLoading] = useState(false);

  const handleUpdateTask = useCallback(async () => {
    if (
      !editForm.title ||
      !editForm.users.length ||
      !editForm.dateRange.start ||
      !editForm.dateRange.end
    ) {
      alert("Please fill all required fields");
      return;
    }

    const updatedData = {
      title: editForm.title,
      description: editForm.description,
      assignedTo: editForm.users.map((u) => u.id),
      startDate: new Date(editForm.dateRange.start.toString()).toISOString(),
      dueDate: new Date(editForm.dateRange.end.toString()).toISOString(),
      status: task.status,
      teamId: task.teamId,
    };

    console.log("UPDATE :: ", updatedData);

    try {
      setLoading(true);
      const updatedTask = await updateKanbanItem(task.id, updatedData);

      // Update task data with backend response
      setTaskData((prev) => {
        const newState = { ...prev };
        newState[task.status] = newState[task.status].map((t) =>
          t.id === task.id
            ? {
                id: updatedTask._id || task.id,
                name: updatedTask.title || editForm.title,
                description: updatedTask.description || editForm.description,
                status: (updatedTask.status || task.status) as ColumnType,
                users: (
                  updatedTask.assignedTo || editForm.users.map((u) => u.id)
                ).map((userId: string) => ({
                  id: userId,
                })),
                startDate:
                  updatedTask.startDate?.split("T")[0] ||
                  editForm.dateRange.start.toString(),
                endDate:
                  updatedTask.dueDate?.split("T")[0] ||
                  editForm.dateRange.end.toString(),
                teamId: updatedTask.teamId?._id || task.teamId,
              }
            : t
        );
        return newState;
      });

      // Reset form with updated backend data
      setEditForm({
        title: updatedTask.title || editForm.title,
        description: updatedTask.description || editForm.description,
        users: members.filter((m) =>
          (updatedTask.assignedTo || editForm.users.map((u) => u.id)).includes(
            m.id
          )
        ),
        dateRange: {
          start: parseDate(
            updatedTask.startDate?.split("T")[0] ||
              editForm.dateRange.start.toString()
          ),
          end: parseDate(
            updatedTask.dueDate?.split("T")[0] ||
              editForm.dateRange.end.toString()
          ),
        },
      });

      setIsEditing(false);
    } catch (error) {
      console.error("Error updating task:", error);
      alert("Failed to update task. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [editForm, task, setTaskData, setEditForm, setIsEditing, members]);

  return (
    <div className="flex flex-col gap-3 p-3 mb-4 bg-background2 rounded-lg shadow-inner overflow-y-scroll">
      <Input
        className="dark"
        classNames={{
          inputWrapper:
            "!bg-background2 !border-1 !border-stroke !rounded-[12px]",
        }}
        placeholder="Task Name"
        type="text"
        value={editForm.title}
        onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
      />
      <Textarea
        className="dark"
        classNames={{
          inputWrapper:
            "!bg-background2 !border-1 !border-stroke !rounded-[12px]",
        }}
        minRows={3}
        placeholder="Description"
        value={editForm.description}
        onChange={(e) =>
          setEditForm({ ...editForm, description: e.target.value })
        }
      />
      <Select
        items={members}
        label="Assigned to"
        selectionMode="multiple"
        selectedKeys={new Set(editForm.users.map((u) => u.id.toString()))}
        className="dark"
        classNames={{
          trigger:
            "bg-background3 text-white border-gray-600 py-2 hover:bg-background3",
          value: "flex items-center gap-2 overflow-x-auto scrollbar-hide",
          listbox: "bg-background3 text-white",
          popoverContent: "bg-background3 border-gray-600",
        }}
        onSelectionChange={(keys) => {
          const selectedUsers = Array.from(keys)
            .map((k) => members.find((u) => u.id.toString() === k))
            .filter((u): u is User => !!u);
          setEditForm((prev) => ({ ...prev, users: selectedUsers }));
        }}
        renderValue={(items) => {
          const visibleItems = items.slice(0, 2);
          const remainingItemsCount = items.length - visibleItems.length;
          return (
            <div className="flex items-center gap-2 w-full">
              {visibleItems.map((item) => {
                const user = item.data as User;
                return (
                  <div key={user.id} className="flex items-center gap-2">
                    <Avatar radius="full" size="sm" src={user.avatar} />
                    <span className="text-sm truncate text-white"></span>
                  </div>
                );
              })}
              {remainingItemsCount > 0 && (
                <span className="text-sm text-gray-400">
                  +{remainingItemsCount} more
                </span>
              )}
            </div>
          );
        }}
      >
        {(user) => (
          <SelectItem
            key={user.id.toString()}
            textValue={user.fullName}
                className="dark"
                classNames={{ wrapper: "hover:bg-background3" }}
              >
          
            <div className="flex items-center gap-2">
              <Avatar radius="full" size="sm" src={user.avatar} />
              <div className="flex flex-col min-w-0">
                <span className="text-sm truncate text-white">
                  {user.fullName}
                </span>
                {/* <span className="text-xs text-gray-400 truncate">{user.email}</span> */}
              </div>
            </div>
          </SelectItem>
        )}
      </Select>
      <DateRangePicker
        isRequired
        label="Task Date Range"
        value={editForm.dateRange}
        onChange={(value) =>
          value && setEditForm({ ...editForm, dateRange: value })
        }
        className="dark"
        classNames={{
          inputWrapper: "bg-background3",
          calendarContent: "    ",
          popoverContent: "dark",
        }}
      />
      <div className="flex gap-2 mt-2">
        <Button
          className={`flex-1 px-4 py-2 text-sm text-white rounded ${
            !editForm.title ||
            !editForm.users.length ||
            !editForm.dateRange.start ||
            !editForm.dateRange.end ||
            loading
              ? "bg-gray-500 cursor-not-allowed"
              : "bg-primary hover:bg-primaryShade"
          }`}
          disabled={
            !editForm.title ||
            !editForm.users.length ||
            !editForm.dateRange.start ||
            !editForm.dateRange.end ||
            loading
          }
          onClick={handleUpdateTask}
        >
          {loading ? "Updating..." : "Update Task"}
        </Button>
        <Button
          className="flex-1 px-4 py-2 text-sm text-white bg-gray-600 rounded hover:bg-gray-500"
          onClick={() => setIsEditing(false)}
        >
          Cancel
        </Button>
      </div>
    </div>
  );
};

export default TaskCardEdit;
