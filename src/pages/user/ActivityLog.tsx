import ActivityLogCard from '../../components/ActivityLogCard'

const ActivityLog = () => {
  return (
    <div className="w-full h-full bg-background2 rounded-[16px] border border-stroke text-white p-4 gap-4 flex flex-col justify-start items-start">
      {/* Header */}
      <div className='w-full h-auto flex flex-col justify-center items-start'>
        <p className="text-white text-[18px] font-semibold">Activity Log</p>
        <p className="text-gray2 text-[14px] font-normal">View yor all activities here</p>
      </div>
      {/* Content */}
      <div className="w-full h-auto flex flex-col justify-start items-center gap-4">
        <ActivityLogCard/>
        <ActivityLogCard/>
      </div>
    </div>
  )
}

export default ActivityLog
