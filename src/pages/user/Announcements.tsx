import AnnouncementCard from '../../components/AnnouncementCard'

const Announcements = () => {
  return (
    <div className="w-full h-full bg-background2 rounded-[16px] border border-stroke text-white p-4 gap-4 flex flex-col justify-start items-start">
      {/* Header */}
      <div className='w-full h-auto flex flex-col justify-center items-start'>
        <p className="text-white text-[18px] font-semibold">Announcements</p>
        <p className="text-gray2 text-[14px] font-normal">View yor all announcements here</p>
      </div>
      {/* Content */}
      <div className="w-full h-auto flex flex-col justify-start items-center gap-4">
        <AnnouncementCard/>
        <AnnouncementCard/>
        <AnnouncementCard/>
      </div>
    </div>
  )
}

export default Announcements
