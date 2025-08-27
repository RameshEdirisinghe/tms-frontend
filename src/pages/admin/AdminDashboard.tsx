import React from 'react'
import {
  Users,
  CheckSquare,
  GitPullRequest,
  UserCog,
  GraduationCap,
  FolderKanban,
  Users2
} from 'lucide-react'
interface TeamMember {
  id: number
  name: string
  role: string
  avatar: string
}
interface Task {
  id: number
  title: string
  status: string
}
const AdminDashboard: React.FC = () => {
  // Sample data for team members and tasks
  const teamMembers: TeamMember[] = [
    {id: 1,name: 'John Doe',role: 'Developer',avatar: 'https://i.pravatar.cc/150?img=1'},
    {id: 2,name: 'Jane Smith',role: 'Designer',avatar: 'https://i.pravatar.cc/150?img=2'},
    {id: 3,name: 'Alex Johnson',role: 'Manager',avatar: 'https://i.pravatar.cc/150?img=3'},
    {id: 4,name: 'Sarah Johnson',role: 'Manager',avatar: 'https://i.pravatar.cc/150?img=1'},
    {id: 5,name: 'Michael Chen',role: 'Manager',avatar: 'https://i.pravatar.cc/150?img=2'},
    {id: 6,name: 'Emma Wilson',role: 'Manager',avatar: 'https://i.pravatar.cc/150?img=3'},
    {id: 7,name: 'James Brown',role: 'Manager',avatar: 'https://i.pravatar.cc/150?img=4'},
    {id: 8,name: 'Lisa Davis',role: 'Manager',avatar: 'https://i.pravatar.cc/150?img=5'},
    {id: 10,name: 'Robert Taylor',role: 'Manager',avatar: 'https://i.pravatar.cc/150?img=6'}
  ]
  const tasks: Task[] = [
    { id: 1, title: 'Implement Login Page', status: 'Completed' },
    { id: 2, title: 'Design Dashboard UI', status: 'Completed' },
    { id: 3, title: 'Database Optimization', status: 'Completed' },
    { id: 4, title: 'Write API Documentation', status: 'To Do' },
    { id: 5, title: 'Test Payment Gateway', status: 'To Do' },
    { id: 6, title: 'Develop User Profile Page', status: 'In Progress' },
    { id: 7, title: 'Component Refactoring', status: 'In Progress' },
    { id: 8, title: 'Develop User Profile Page', status: 'In Progress' },
    { id: 9, title: 'UI UX Refactoring', status: 'In Progress' },
    { id: 10, title: 'Fix Bugs in Chat Module', status: 'Completed' },
    { id: 11, title: 'API intergration', status: 'In Progress' },
    { id: 12, title: 'Develop User Profile Page', status: 'In Progress' }
  ]
  // Filter tasks by status
  const todoTasks = tasks.filter(task => task.status === 'To Do')
  const inProgressTasks = tasks.filter(task => task.status === 'In Progress')
  const completedTasks = tasks.filter(task => task.status === 'Completed')
  return (
    <div className='w-full h-full   bg-background2 rounded-2xl border border-stroke text-white p-4 sm:p-6'>
      {/* Top Heading */}
      <div className='mb-6 sm:mb-8'>
        <h1 className='text-white text-lg sm:text-xl font-semibold'>
          Dashboard
        </h1>
        <p className='text-gray2 text-sm sm:text-base font-normal'>
          See Analytics
        </p>
      </div>
      {/* Dashboard Cards */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4'>
        <div className='bg-background3 p-3 rounded-2xl border border-stroke shadow-lg flex h-auto relative'>
          <Users className='w-8 h-8 text-primary mt-6 mr-4' />
          <div className='flex flex-col'>
            <h3 className='text-sm sm:text-sm font-medium mt-6'>
              Total Employees
            </h3>
            <p className='text-xl sm:text-1xl mt-2'>150</p>
          </div>
        </div>
        <div className='bg-background3 p-3 rounded-2xl border border-stroke shadow-lg flex h-auto relative'>
          <UserCog className='w-8 h-8 text-primary mt-6 mr-4' />
          <div className='flex flex-col'>
            <h3 className='text-sm sm:text-sm font-medium mt-6'>Supervisors</h3>
            <p className='text-xl sm:text-1xl mt-2'>12</p>
          </div>
        </div>
        <div className='bg-background3 p-3 rounded-2xl border border-stroke shadow-lg flex h-auto relative'>
          <GraduationCap className='w-8 h-8 text-primary mt-6 mr-4' />
          <div className='flex flex-col'>
            <h3 className='text-sm sm:text-sm font-medium mt-6'>
              Coordinators
            </h3>
            <p className='text-xl sm:text-1xl mt-2'>12</p>
          </div>
        </div>
        <div className='bg-background3 p-3 rounded-2xl border border-stroke shadow-lg flex h-auto relative'>
          <Users2 className='w-8 h-8 text-primary mt-6 mr-4' />
          <div className='flex flex-col'>
            <h3 className='text-sm sm:text-sm font-medium mt-6'>
              Team Members
            </h3>
            <p className='text-xl sm:text-1xl mt-2'>12</p>
          </div>
        </div>
        <div className='bg-background3 p-3 rounded-2xl border border-stroke shadow-lg flex h-auto relative'>
          <FolderKanban className='w-8 h-8 text-primary mt-6 mr-4' />
          <div className='flex flex-col'>
            <h3 className='text-sm sm:text-sm font-medium mt-6'>
              Active Projects
            </h3>
            <p className='text-xl sm:text-1xl mt-2'>12</p>
          </div>
        </div>
        <div className='bg-background3 p-3 rounded-2xl border border-stroke shadow-lg flex h-auto relative'>
          <GitPullRequest className='w-8 h-8 text-primary mt-6 mr-4' />
          <div className='flex flex-col'>
            <h3 className='text-sm sm:text-sm font-medium mt-6'>
              Pending Tasks
            </h3>
            <p className='text-xl sm:text-1xl mt-2'>
              {todoTasks.length + inProgressTasks.length}
            </p>
          </div>
        </div>
        <div className='bg-background3 p-6 rounded-2xl border border-stroke shadow-lg flex flex-col min-h-[150px] col-span-2 '>
          <h3 className='text-base sm:text-lg font-medium mb-2'>
            Team Members
          </h3>
          <div className="w-48  left-12 top-2">
      {/* <label className="block text-sm text-[var(--color-gray2)] mb-2">
        Select Team
      </label> */}
      {/* <select
        className="w-full rounded-lg border border-[var(--color-stroke)] bg-[var(--color-background2)] text-[var(--color-white)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
      >
        <option value="team1" className="bg-[var(--color-background2)]">
          Team 1
        </option>
        <option value="team2" className="bg-[var(--color-background2)]">
          Team 2
        </option>
      </select> */}
    </div>
          <div className='space-y-3 mt-4'>
            {teamMembers.map(member => (
              <div key={member.id} className='flex items-center space-x-3'>
                <img
                  src={member.avatar}
                  alt={member.name}
                  className='w-10 h-10 rounded-full border border-primaryShade'
                />
                <div>
                  <p className='text-sm font-medium text-white'>
                    {member.name}
                  </p>
                  <p className='text-xs text-gray2'>{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className='bg-background3 p-6 rounded-2xl border border-stroke shadow-lg flex flex-col min-h-[150px] col-span-4'>
          <h3 className='text-base sm:text-lg font-medium mb-4'>Tasks</h3>
          <div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
            {/* To Do Tasks */}
            <div>
              <h4 className='text-sm font-medium text-gray1 mb-2'>To Do</h4>
              <div className='space-y-3'>
                {todoTasks.length > 0 ? (
                  todoTasks.map(task => (
                    <div key={task.id} className='flex items-center space-x-3'>
                      <CheckSquare className='w-6 h-6 text-gray2' />
                      <div>
                        <p className='text-sm font-medium text-white'>
                          {task.title}
                        </p>
                        <p className='text-xs text-gray2'>{task.status}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className='text-xs text-gray2'>No tasks to do</p>
                )}
              </div>
            </div>
            {/* In Progress Tasks */}
            <div>
              <h4 className='text-sm font-medium text-gray1 mb-2'>
                In Progress
              </h4>
              <div className='space-y-3'>
                {inProgressTasks.length > 0 ? (
                  inProgressTasks.map(task => (
                    <div key={task.id} className='flex items-center space-x-3'>
                      <CheckSquare className='w-6 h-6 text-yellow-400' />
                      <div>
                        <p className='text-sm font-medium text-white'>
                          {task.title}
                        </p>
                        <p className='text-xs text-gray2'>{task.status}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className='text-xs text-gray2'>No tasks in progress</p>
                )}
              </div>
            </div>
            {/* Completed Tasks */}
            <div>
              <h4 className='text-sm font-medium text-gray1 mb-2'>Completed</h4>
              <div className='space-y-3'>
                {completedTasks.length > 0 ? (
                  completedTasks.map(task => (
                    <div key={task.id} className='flex items-center space-x-3'>
                      <CheckSquare className='w-6 h-6 text-primary' />
                      <div>
                        <p className='text-sm font-medium text-white'>
                          {task.title}
                        </p>
                        <p className='text-xs text-gray2'>{task.status}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className='text-xs text-gray2'>No completed tasks</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <footer className='text-center text-sm text-gray-500 py-4 mt-5'>
        © 2025 Residue Solutions, Residue Team Incorporated. All rights
        reserved.
      </footer>
    </div>
  )
}
export default AdminDashboard