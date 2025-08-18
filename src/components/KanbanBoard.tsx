import React, { useState, useEffect, useRef } from 'react';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { TouchBackend } from 'react-dnd-touch-backend';
import {
  Avatar,
  AvatarGroup,
  Select,
  SelectItem,
  DateRangePicker,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Tooltip,
} from '@heroui/react';
import { parseDate } from '@internationalized/date';
import { useDateFormatter } from '@react-aria/i18n';
import { Pencil, Trash, MoreVertical } from 'lucide-react';
import { teamAvatars } from './common/ProfileCard';

// Define types for our data structures
interface User {
  id: number;
  fullName: string;
  username: string;
  email: string;
  avatar: string;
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

// Constants
const ItemType = { CARD: 'card' };
const COLUMNS = ['To Do', 'In Progress', 'Finished'] as const;
type ColumnType = typeof COLUMNS[number];

// Mock data
const mockUsers: User[] = teamAvatars.map((avatar, index) => ({
  id: index + 1,
  fullName: `User ${index + 1}`,
  username: `user${index + 1}`,
  email: `user${index + 1}@example.com`,
  avatar,
}));

const mockTasks: Task[] = [
  {
    id: '1',
    name: 'Design UI Mockups',
    description: 'Create wireframes for all main screens',
    status: 'To Do',
    users: [{ id: 1 }, { id: 2 }],
    startDate: '2025-06-20',
    endDate: '2025-06-25',
    teamId: 'team1',
  },
  {
    id: '2',
    name: 'Implement Auth System',
    description: 'Set up JWT authentication',
    status: 'In Progress',
    users: [{ id: 3 }],
    startDate: '2025-06-18',
    endDate: '2025-06-22',
    teamId: 'team1',
  },
  {
    id: '3',
    name: 'Database Optimization',
    description: 'Optimize SQL queries for performance',
    status: 'In Progress',
    users: [{ id: 4 }, { id: 5 }],
    startDate: '2025-06-21',
    endDate: '2025-06-28',
    teamId: 'team1',
  },
  {
    id: '4',
    name: 'Write Unit Tests',
    description: 'Add unit tests for backend APIs',
    status: 'To Do',
    users: [{ id: 2 }, { id: 6 }],
    startDate: '2025-06-23',
    endDate: '2025-06-30',
    teamId: 'team1',
  },
  {
    id: '5',
    name: 'Deploy to Production',
    description: 'Deploy latest version to production server',
    status: 'Finished',
    users: [{ id: 1 }, { id: 3 }, { id: 5 }],
    startDate: '2025-06-15',
    endDate: '2025-06-17',
    teamId: 'team1',
  },
];

// Form state interface
interface TaskFormState {
  title: string;
  description: string;
  users: User[];
  dateRange: {
    start: ReturnType<typeof parseDate>;
    end: ReturnType<typeof parseDate>;
  };
}

// TaskCard component
const TaskCard: React.FC<{
  task: Task;
  setTaskData: React.Dispatch<React.SetStateAction<Record<ColumnType, Task[]>>>;
  members: User[];
}> = ({ task, setTaskData, members }) => {
  const [{ isDragging }, drag] = useDrag(
    () => ({
      type: ItemType.CARD,
      item: { ...task },
      collect: (monitor) => ({
        isDragging: monitor.isDragging(),
      }),
    }),
    [task]
  );

  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<TaskFormState>({
    title: task.name,
    description: task.description,
    users: task.users
      .map((u) => members.find((m) => m.id === u.id))
      .filter(Boolean) as User[],
    dateRange: {
      start: parseDate(task.startDate),
      end: parseDate(task.endDate),
    },
  });

  const formatter = useDateFormatter({ dateStyle: 'medium' });
  const dragRef = useRef<HTMLDivElement>(null);
  drag(dragRef);

  const getUserDetails = (userId: number): User =>
    members.find((member) => member.id === userId) || {
      id: userId,
      username: 'Unknown',
      fullName: 'Unknown User',
      email: 'unknown@example.com',
      avatar: 'https://i.pravatar.cc/150?u=unknown',
    };

  const handleUpdateTask = () => {
    if (!editForm.title || !editForm.users.length || !editForm.dateRange) {
      alert('Please fill all required fields');
      return;
    }

    setTaskData((prev) => {
      const newState = { ...prev };
      for (const col in newState) {
        newState[col as ColumnType] = newState[col as ColumnType].map((t) =>
          t.id === task.id
            ? {
                ...t,
                name: editForm.title,
                description: editForm.description,
                users: editForm.users.map((u) => ({ id: u.id })),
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

  const handleDeleteTask = () => {
    if (!confirm('Are you sure you want to delete this task?')) return;

    setTaskData((prev) => {
      const newState = { ...prev };
      for (const col in newState) {
        newState[col as ColumnType] = newState[col as ColumnType].filter(
          (t) => t.id !== task.id
        );
      }
      return newState;
    });
  };

  return (
    <div
      ref={dragRef}
      className={`bg-[#2A2A2A] border rounded-lg p-4 mb-3 shadow-inner transition-shadow ${
        isDragging ? 'opacity-50' : 'opacity-100'
      }`}
      style={{ cursor: 'grab' }}
    >
      {isEditing ? (
        <div className="flex flex-col gap-3">
          <input
            className="w-full p-2 text-sm border border-gray-600 rounded bg-[#212121] text-white"
            placeholder="Task Name"
            type="text"
            value={editForm.title}
            onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
          />
          <textarea
            className="w-full p-2 text-sm border border-gray-600 rounded bg-[#212121] text-white min-h-[80px]"
            placeholder="Description"
            value={editForm.description}
            onChange={(e) =>
              setEditForm({ ...editForm, description: e.target.value })
            }
          />
          <Select
            classNames={{
              trigger:
                'min-h-12 py-1 text-sm bg-[#212121] text-white border-gray-600',
              value:
                'flex items-center justify-center gap-2 overflow-x-auto scrollbar-hide',
              listbox: 'bg-[#212121] text-white',
              popoverContent: 'bg-[#212121] border-gray-600',
            }}
            items={members}
            label="Assigned to"
            selectedKeys={new Set(editForm.users.map((u) => u.id.toString()))}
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
                        <span className="text-sm truncate text-white">
                          {user.fullName}
                        </span>
                      </div>
                    );
                  })}
                  {remainingItemsCount > 0 && (
                    <span className="text-sm text-gray-600">
                      +{remainingItemsCount} more
                    </span>
                  )}
                </div>
              );
            }}
            selectionMode="multiple"
            onSelectionChange={(keys) => {
              const selectedUsers = Array.from(keys)
                .map((k) => members.find((u) => u.id === Number(k)))
                .filter(Boolean) as User[];
              setEditForm((prev) => ({ ...prev, users: selectedUsers }));
            }}
          >
            {(user) => (
              <SelectItem key={user.id} textValue={user.fullName}>
                <div className="flex items-center gap-2">
                  <Avatar radius="full" size="sm" src={user.avatar} />
                  <div className="flex flex-col min-w-0">
                    <span className="text-sm truncate text-white">
                      {user.fullName}
                    </span>
                    <span className="text-xs text-gray-400 truncate">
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
            className="bg-[#212121] text-white border-gray-600"
          />
          <div className="flex gap-2 mt-1">
            <button
              className={`flex-1 px-3 py-2 text-sm text-white rounded ${
                editForm.title && editForm.users.length && editForm.dateRange
                  ? 'bg-[#065F46] hover:bg-[#047857]'
                  : 'bg-gray-600 cursor-not-allowed'
              }`}
              disabled={
                !editForm.title || !editForm.users.length || !editForm.dateRange
              }
              onClick={handleUpdateTask}
            >
              Update Task
            </button>
            <button
              className="flex-1 px-3 py-2 text-sm text-white bg-gray-600 rounded hover:bg-gray-700"
              onClick={() => setIsEditing(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex items-start justify-between">
            <p className="flex-1 text-base font-semibold text-white truncate">
              {task.name || 'Untitled'}
            </p>
            <Dropdown>
              <DropdownTrigger>
                <button className="p-1 text-gray-400 hover:text-white">
                  <MoreVertical size={16} />
                </button>
              </DropdownTrigger>
              <DropdownMenu aria-label="Task Actions">
                <DropdownItem
                  key="edit"
                  startContent={<Pencil size={14} />}
                  onClick={() => setIsEditing(true)}
                >
                  Edit
                </DropdownItem>
                <DropdownItem
                  key="delete"
                  color="danger"
                  startContent={<Trash size={14} />}
                  onClick={handleDeleteTask}
                >
                  Delete
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </div>
          <p className="mt-1 text-sm text-gray-400 break-words line-clamp-2">
            {task.description || 'No description'}
          </p>
          <div className="w-full h-px my-2 bg-gray-600" />
          <div className="mt-3 space-y-1 text-sm text-gray-400">
            <p>Created: {formatter.format(new Date(task.startDate))}</p>
            <p>Due: {formatter.format(new Date(task.endDate))}</p>
            <p className="font-medium text-gray-300">Status: {task.status}</p>
          </div>
          {task.users.length > 0 && (
            <div className="flex items-center justify-end mt-3 space-x-2">
              <AvatarGroup isBordered max={3} className="flex flex-wrap gap-2">
                {task.users.map((user) => {
                  const userDetails = getUserDetails(user.id);
                  return (
                    <Tooltip
                      key={user.id}
                      content={
                        <div className="px-1 py-2">
                          <div className="font-bold text-small text-black">
                            {userDetails.fullName}
                          </div>
                        </div>
                      }
                    >
                      <Avatar
                        aria-label={`Avatar of ${userDetails.fullName}`}
                        size="sm"
                        src={userDetails.avatar}
                        className="cursor-pointer"
                      />
                    </Tooltip>
                  );
                })}
              </AvatarGroup>
            </div>
          )}
        </>
      )}
    </div>
  );
};

// Column component
const Column: React.FC<{
  title: ColumnType;
  tasks: Task[];
  onDrop: (item: Task, newColumn: ColumnType) => void;
  handleAddTask: (params: {
    form: TaskFormState;
    setForm: React.Dispatch<React.SetStateAction<TaskFormState>>;
    setTaskData: React.Dispatch<React.SetStateAction<Record<ColumnType, Task[]>>>;
    setIsFormVisible: React.Dispatch<React.SetStateAction<boolean>>;
  }) => void;
  form: TaskFormState;
  setForm: React.Dispatch<React.SetStateAction<TaskFormState>>;
  isAddTaskAllowed?: boolean;
  isFormVisible: boolean;
  setIsFormVisible: React.Dispatch<React.SetStateAction<boolean>>;
  members: User[];
  setTaskData: React.Dispatch<React.SetStateAction<Record<ColumnType, Task[]>>>;
}> = ({
  title,
  tasks = [],
  onDrop,
  handleAddTask,
  form,
  setForm,
  isAddTaskAllowed = false,
  isFormVisible = false,
  setIsFormVisible,
  members,
  setTaskData,
}) => {
  const [{ isOver }, drop] = useDrop(
    () => ({
      accept: ItemType.CARD,
      drop: (item: Task) => onDrop(item, title),
      collect: (monitor) => ({
        isOver: monitor.isOver(),
      }),
    }),
    [title]
  );

  return (
    <div
      ref={drop}
      className={`flex flex-col p-4 rounded-lg bg-[#212121] transition-colors ${
        isOver ? 'border-2 border-green-500' : 'border-2 border-transparent'
      }`}
      style={{
        minHeight: '512px',
        maxHeight: 'calc(100vh - 200px)',
        overflow: 'hidden',
      }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          {isAddTaskAllowed && (
            <button
              className="w-8 h-8 mr-2 text-gray-400 bg-[#2A2A2A] border border-gray-600 rounded-full hover:bg-gray-700"
              onClick={() => setIsFormVisible(!isFormVisible)}
            >
              <span className="text-lg">{isFormVisible ? '−' : '+'}</span>
            </button>
          )}
          <p className="text-base font-semibold text-white truncate">{title}</p>
        </div>
        <span className="px-2 py-1 text-xs font-medium text-gray-400 bg-gray-600 rounded-full">
          {tasks.length}
        </span>
      </div>

      {isAddTaskAllowed && isFormVisible && (
        <div className="flex flex-col gap-3 p-3 mb-4 bg-[#2A2A2A] rounded-lg shadow-inner">
          <input
            required
            className="w-full p-2 text-sm border border-gray-600 rounded bg-[#212121] text-white"
            placeholder="Task Name"
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <textarea
            className="w-full p-2 text-sm border border-gray-600 rounded bg-[#212121] text-white min-h-[80px]"
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <Select
            classNames={{
              trigger:
                'min-h-12 py-2 text-sm bg-[#212121] text-white border-gray-600',
              value:
                'flex items-center justify-center gap-2 overflow-x-auto scrollbar-hide',
              listbox: 'bg-[#212121] text-white',
              popoverContent: 'bg-[#212121] border-gray-600',
              item: 'text-white bg-[#212121] data-[hover=true]:bg-[#212121] data-[selected=true]:bg-gray-600',
            }}
            items={members}
            label="Assigned to"
            selectedKeys={new Set(form.users.map((u) => u.id.toString()))}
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
                        <span className="text-sm truncate text-white">
                          {user.fullName}
                        </span>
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
            selectionMode="multiple"
            onSelectionChange={(keys) => {
              const selectedUsers = Array.from(keys)
                .map((k) => members.find((u) => u.id === Number(k)))
                .filter(Boolean) as User[];
              setForm((prev) => ({ ...prev, users: selectedUsers }));
            }}
          >
            {(user) => (
              <SelectItem key={user.id} textValue={user.fullName}>
                <div className="flex items-center gap-2">
                  <Avatar radius="full" size="sm" src={user.avatar} />
                  <div className="flex flex-col min-w-0">
                    <span className="text-sm truncate text-white">
                      {user.fullName}
                    </span>
                    <span className="text-xs text-gray-400 truncate">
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
            value={form.dateRange}
            onChange={(value) => setForm({ ...form, dateRange: value })}
            className="bg-[#212121] text-white border-gray-600"
          />
          <div className="flex gap-2 mt-1">
            <button
              className={`flex-1 px-3 py-2 text-sm text-white rounded ${
                form.title && form.users.length && form.dateRange
                  ? 'bg-[#065F46] hover:bg-[#047857]'
                  : 'bg-gray-600 cursor-not-allowed'
              }`}
              disabled={!form.title || !form.users.length || !form.dateRange}
              onClick={() =>
                handleAddTask({ form, setForm, setTaskData, setIsFormVisible })
              }
            >
              + Add Task
            </button>
            <button
              className="flex-1 px-3 py-2 text-sm text-white bg-gray-600 rounded hover:bg-gray-700"
              onClick={() => setIsFormVisible(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="flex-1 pr-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-[#212121]">
        {tasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-400">
            <p className="text-sm">No tasks here yet</p>
            {isAddTaskAllowed && (
              <button
                className="mt-2 text-xs text-green-500 hover:text-green-600"
                onClick={() => setIsFormVisible(true)}
              >
                + Add your first task
              </button>
            )}
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              setTaskData={setTaskData}
              members={members}
            />
          ))
        )}
      </div>
    </div>
  );
};

// Main KanbanBoard component
const KanbanBoard: React.FC = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [taskData, setTaskData] = useState<Record<ColumnType, Task[]>>({
    'To Do': [],
    'In Progress': [],
    'Finished': [],
  });
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [form, setForm] = useState<TaskFormState>({
    title: '',
    description: '',
    users: [],
    dateRange: {
      start: parseDate('2025-06-20'),
      end: parseDate('2025-06-27'),
    },
  });

  useEffect(() => {
    // Initialize with mock data
    const initialTaskData: Record<ColumnType, Task[]> = {
      'To Do': [],
      'In Progress': [],
      'Finished': [],
    };
    mockTasks.forEach((task) => {
      initialTaskData[task.status as ColumnType].push(task);
    });
    setTaskData(initialTaskData);

    // Handle responsive layout
    const handleResize = () => {
      const width = window.innerWidth;
      setIsMobile(width < 640);
      setIsTablet(width >= 640 && width < 1024);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleAddTask = ({
    form,
    setForm,
    setTaskData,
    setIsFormVisible,
  }: {
    form: TaskFormState;
    setForm: React.Dispatch<React.SetStateAction<TaskFormState>>;
    setTaskData: React.Dispatch<React.SetStateAction<Record<ColumnType, Task[]>>>;
    setIsFormVisible: React.Dispatch<React.SetStateAction<boolean>>;
  }) => {
    if (!form.title || !form.users.length || !form.dateRange) {
      alert('Please fill all required fields');
      return;
    }

    const newTask: Task = {
      id: Math.random().toString(36).substr(2, 9),
      name: form.title,
      description: form.description,
      status: 'To Do',
      users: form.users.map((user) => ({ id: user.id })),
      startDate: form.dateRange.start.toString(),
      endDate: form.dateRange.end.toString(),
      teamId: 'team1',
    };

    setTaskData((prev) => ({
      ...prev,
      'To Do': [...prev['To Do'], newTask],
    }));

    setForm({
      title: '',
      description: '',
      users: [],
      dateRange: {
        start: parseDate('2025-06-20'),
        end: parseDate('2025-06-27'),
      },
    });
    setIsFormVisible(false);
  };

  const handleDrop = (item: Task, newColumn: ColumnType) => {
    setTaskData((prev) => {
      const newState = { ...prev };
      Object.keys(newState).forEach((col) => {
        newState[col as ColumnType] = newState[col as ColumnType].filter(
          (t) => t.id !== item.id
        );
      });
      newState[newColumn] = [
        ...newState[newColumn],
        { ...item, status: newColumn },
      ];
      return newState;
    });
  };

  return (
    <DndProvider
      backend={isMobile ? TouchBackend : HTML5Backend}
      options={isMobile ? { enableMouseEvents: true } : undefined}
    >
      <div className="flex flex-col w-full h-full gap-4 p-4 bg-[#1A1A1A] rounded-lg min-w-0 overflow-x-hidden">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-semibold text-white">Task Board</h2>
            <p className="text-sm text-gray-400">Kanban task management board</p>
          </div>
          <button
            className="px-4 py-2 text-sm font-medium text-white bg-[var(--color-primary)] rounded-md hover:bg-[var(--color-primaryShade)]"
            onClick={() => setIsFormVisible(true)}
          >
            + New Task
          </button>
        </div>

        {isMobile ? (
          <div className="grid grid-cols-1 gap-4 w-full min-w-0">
            {COLUMNS.map((col) => (
              <Column
                key={col}
                title={col}
                tasks={taskData[col]}
                onDrop={handleDrop}
                handleAddTask={handleAddTask}
                form={form}
                setForm={setForm}
                isAddTaskAllowed={col === 'To Do'}
                isFormVisible={isFormVisible}
                setIsFormVisible={setIsFormVisible}
                members={mockUsers}
                setTaskData={setTaskData}
              />
            ))}
          </div>
        ) : isTablet ? (
          <div className="grid grid-cols-1 gap-4 w-full min-w-0">
            <div className="grid grid-cols-2 gap-4 w-full min-w-0">
              <Column
                title="To Do"
                tasks={taskData['To Do']}
                onDrop={handleDrop}
                handleAddTask={handleAddTask}
                form={form}
                setForm={setForm}
                isAddTaskAllowed={true}
                isFormVisible={isFormVisible}
                setIsFormVisible={setIsFormVisible}
                members={mockUsers}
                setTaskData={setTaskData}
              />
              <Column
                title="In Progress"
                tasks={taskData['In Progress']}
                onDrop={handleDrop}
                handleAddTask={handleAddTask}
                form={form}
                setForm={setForm}
                isAddTaskAllowed={false}
                isFormVisible={isFormVisible}
                setIsFormVisible={setIsFormVisible}
                members={mockUsers}
                setTaskData={setTaskData}
              />
            </div>
            <Column
              title="Finished"
              tasks={taskData['Finished']}
              onDrop={handleDrop}
              handleAddTask={handleAddTask}
              form={form}
              setForm={setForm}
              isAddTaskAllowed={false}
              isFormVisible={isFormVisible}
              setIsFormVisible={setIsFormVisible}
              members={mockUsers}
              setTaskData={setTaskData}
            />
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-4 w-full min-w-0">
            {COLUMNS.map((col) => (
              <Column
                key={col}
                title={col}
                tasks={taskData[col]}
                onDrop={handleDrop}
                handleAddTask={handleAddTask}
                form={form}
                setForm={setForm}
                isAddTaskAllowed={col === 'To Do'}
                isFormVisible={isFormVisible}
                setIsFormVisible={setIsFormVisible}
                members={mockUsers}
                setTaskData={setTaskData}
              />
            ))}
          </div>
        )}
      </div>
    </DndProvider>
  );
};

export default KanbanBoard;