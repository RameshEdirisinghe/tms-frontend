import { useEffect, useState } from "react"
import DataTable from "../../components/common/DataTable"
import { getAllUsers } from "../../services/userService"
import { userDataTable } from "../../data/userDataTable"

const Users = () => {
  const [data, setData] = useState([])
  const getAllUsersHandler = async () => {
    try {
      const response = await getAllUsers()
      setData(response)
      console.log(response)
    } catch (error) {
      console.error('Error fetching users:', error)
    }
  }

  useEffect(() => {
    getAllUsersHandler()
  }, [])

  return (
    <div className='w-full h-full bg-background2 rounded-[16px] border-1 border-stroke flex flex-col justify-start items-center text-white p-6 gap-4'>
      <div className='w-full h-auto flex flex-row justify-between items-center'>
        <div className='w-full h-auto flex flex-col justify-center items-start'>
          <p className="text-white text-[18px] font-semibold">Users</p>
          <p className="text-gray2 text-[14px] font-normal">Manage all users here</p>
        </div>
      </div>

      {/* Table */}
      <DataTable 
        tableData={userDataTable} 
        tableFor={'users'} 
        data={data} 
        callBack={getAllUsersHandler} 
      />
    </div>
  )
}

export default Users
