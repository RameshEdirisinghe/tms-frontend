import DataTable from "../../components/common/DataTable"
import { projectDataTable } from "../../data/projectDataTable"

const AdminAnnouncements = () => {
  return (
    <div className='w-full h-full bg-background2 rounded-[16px] border-1 border-stroke flex flex-col justify-start items-center text-white p-6 gap-4'>
      <div className='w-full h-auto flex flex-row justify-between items-center'>
        <div className='w-full h-auto flex flex-col justify-center items-start'>
          <p className="text-white text-[18px] font-semibold">Announcements</p>
          <p className="text-gray2 text-[14px] font-normal">Manage all announcements here</p>
        </div>
      </div>

      {/* Table */}
      <DataTable tableData={projectDataTable} tableFor={'announcements'}/>
    </div>
  )
}

export default AdminAnnouncements
