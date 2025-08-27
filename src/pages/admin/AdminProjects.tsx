import { useEffect, useState } from "react"
import DataTable from "../../components/common/DataTable"
import { projectDataTable } from "../../data/projectDataTable"
import { getProjects, type Project } from "../../services/projectService"

const AdminProjects = () => {
    const [data, setData] = useState<Project[]>([])
    const getAllProjectsHandler = async () => {
      try {
        const response = await getProjects()
        setData(response)
        console.log(response)
      } catch (error) {
        console.error('Error fetching users:', error)
      }
    }
  
    useEffect(() => {
      getAllProjectsHandler()
    }, [])

  return (
    <div className='w-full h-full bg-background2 rounded-[16px] border-1 border-stroke flex flex-col justify-start items-center text-white p-6 gap-4 overflow-y-auto'>
      <div className='w-full h-auto flex flex-row justify-between items-center'>
        <div className='w-full h-auto flex flex-col justify-center items-start'>
          <p className="text-white text-[18px] font-semibold">Projects</p>
          <p className="text-gray2 text-[14px] font-normal">Manage all projects here</p>
        </div>
      </div>

      {/* Table */}
      <DataTable 
        tableData={projectDataTable} 
        tableFor={'projects'}
        data={data} 
        callBack={getAllProjectsHandler} 
      />
    </div>
  )
}

export default AdminProjects