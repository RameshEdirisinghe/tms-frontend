import React, { useState, useEffect, useCallback } from "react";
import { Select, SelectItem, DateRangePicker, Avatar, Button } from "@heroui/react";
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

  // Pre-fill form with task data
  useEffect(() => {
    const assignedUsers = members.filter((m) =>
      task.users.some((u) => u.id.toString() === m.id)
    );
    setEditForm({
      title: task.name || "",
      description: task.description || "",
      users: assignedUsers,
      dateRange: {
        start: parseDate(task.startDate || new Date().toISOString().split("T")[0]),
        end: parseDate(task.endDate || new Date().toISOString().split("T")[0]),
      },
    });
  }, [task, members, setEditForm]);

  const handleUpdateTask = useCallback(async () => {
    if (!editForm.title || !editForm.users.length || !editForm.dateRange.start || !editForm.dateRange.end) {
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
                users: (updatedTask.assignedTo || editForm.users.map((u) => u.id)).map((userId: string) => ({
                  id: userId,
                })),
                startDate: updatedTask.startDate?.split("T")[0] || editForm.dateRange.start.toString(),
                endDate: updatedTask.dueDate?.split("T")[0] || editForm.dateRange.end.toString(),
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
        users: members.filter((m) => (updatedTask.assignedTo || editForm.users.map((u) => u.id)).includes(m.id)),
        dateRange: {
          start: parseDate(updatedTask.startDate?.split("T")[0] || editForm.dateRange.start.toString()),
          end: parseDate(updatedTask.dueDate?.split("T")[0] || editForm.dateRange.end.toString()),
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
    <div className="flex flex-col gap-3 p-4 bg-background2 rounded-lg border border-gray3">
      <input
        className="w-full p-2 text-sm border border-gray-600 rounded bg-background3 text-white"
        placeholder="Task Name"
        type="text"
        value={editForm.title}
        onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
      />
      <textarea
        className="w-full p-2 text-sm border border-gray-600 rounded bg-background3 text-white min-h-[80px]"
        placeholder="Description"
        value={editForm.description}
        onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
      />
      <Select
        items={members}
        label="Assigned to"
        selectionMode="multiple"
        selectedKeys={new Set(editForm.users.map((u) => u.id.toString()))}
        classNames={{
          trigger: "min-h-12 py-1 text-sm bg-background3 text-white border-gray-600",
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
                    <span className="text-sm truncate text-white">{user.fullName}</span>
                  </div>
                );
              })}
              {remainingItemsCount > 0 && (
                <span className="text-sm text-gray-400">+{remainingItemsCount} more</span>
              )}
            </div>
          );
        }}
      >
        {(user) => (
          <SelectItem
            key={user.id.toString()}
            textValue={user.fullName}
            className={
              editForm.users.some((u) => u.id.toString() === user.id.toString())
                ? "bg-primaryShade/20"
                : ""
            }
          >
            <div className="flex items-center gap-2">
              <Avatar radius="full" size="sm" src={user.avatar} />
              <div className="flex flex-col min-w-0">
                <span className="text-sm truncate text-white">{user.fullName}</span>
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
        onChange={(value) => value && setEditForm({ ...editForm, dateRange: value })}
        className="bg-background3 text-white border-gray-600"
      />
      <div className="flex gap-2 mt-2">
        <Button
          className={`flex-1 px-4 py-2 text-sm text-white rounded ${
            !editForm.title || !editForm.users.length || !editForm.dateRange.start || !editForm.dateRange.end || loading
              ? "bg-gray-500 cursor-not-allowed"
              : "bg-primary hover:bg-primaryShade"
          }`}
          disabled={!editForm.title || !editForm.users.length || !editForm.dateRange.start || !editForm.dateRange.end || loading}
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