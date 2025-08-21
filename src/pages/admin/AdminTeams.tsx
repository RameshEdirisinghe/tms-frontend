import { useEffect, useState } from "react"
import DataTable from "../../components/common/DataTable"
import { getTeams } from "../../services/teamService"
import { teamDataTable } from "../../data/teamTableData"
import type { Team } from "../../services/teamService"

const AdminTeams = () => {
  const [data, setData] = useState<Team[]>([])
  const getAllTeamsHandler = async () => {
    try {
      const response = await getTeams()
      setData(response)
      // console.log(response)
    } catch (error) {
      console.error('Error fetching users:', error)
    }
  }

  useEffect(() => {
    getAllTeamsHandler()
  }, [])

  return (
    <div className='w-full h-full bg-background2 rounded-[16px] border-1 border-stroke flex flex-col justify-start items-center text-white p-6 gap-4'>
      <div className='w-full h-auto flex flex-row justify-between items-center'>
        <div className='w-full h-auto flex flex-col justify-center items-start'>
          <p className="text-white text-[18px] font-semibold">Teams</p>
          <p className="text-gray2 text-[14px] font-normal">Manage all teams here</p>
        </div>
      </div>

      {/* Table */}
      <DataTable 
        tableData={teamDataTable} 
        tableFor={'teams'} 
        data={data} 
        callBack={getAllTeamsHandler} 
      />
    </div>
  )
}

export default AdminTeams
