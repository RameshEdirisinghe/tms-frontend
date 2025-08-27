import React, {useState} from "react"
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Input,
  Button,
  DropdownTrigger,
  Dropdown,
  DropdownMenu,
  DropdownItem,
  Chip,
  Pagination,
  useDisclosure,
} from "@heroui/react"
import {
    Eye,
    Pencil,
    Trash2 as Trash,
} from "lucide-react"
import DeleteModal from "../modals/DeleteModal"
import ViewProjectModal from "../modals/projects/ViewProjectModal"
import CreateEditProjectModal from "../modals/projects/CreateEditProjectModal"
import CreateEditUserModal from "../modals/user/CreateEditUserModal"
import ViewUserModal from "../modals/user/ViewUserModal"
import CreateEditTeamModal from "../modals/teams/CreateEditTeamsModal"
import ViewTeamModal from "../modals/teams/ViewTeamModal"

function capitalize(s) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : ""
}

const PlusIcon = ({size = 24, width, height, ...props}) => {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      focusable="false"
      height={size || height}
      role="presentation"
      viewBox="0 0 24 24"
      width={size || width}
      {...props}
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
      >
        <path d="M6 12h12" />
        <path d="M12 18V6" />
      </g>
    </svg>
  )
}

const VerticalDotsIcon = ({size = 24, width, height, ...props}) => {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      focusable="false"
      height={size || height}
      role="presentation"
      viewBox="0 0 24 24"
      width={size || width}
      {...props}
    >
      <path
        d="M12 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0-6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 12c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"
        fill="currentColor"
      />
    </svg>
  )
}

const SearchIcon = (props) => {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      focusable="false"
      height="1em"
      role="presentation"
      viewBox="0 0 24 24"
      width="1em"
      {...props}
    >
      <path
        d="M11.5 21C16.7467 21 21 16.7467 21 11.5C21 6.25329 16.7467 2 11.5 2C6.25329 2 2 6.25329 2 11.5C2 16.7467 6.25329 21 11.5 21Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <path
        d="M22 22L20 20"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  )
}

const ChevronDownIcon = ({strokeWidth = 1.5, ...otherProps}) => {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      focusable="false"
      height="1em"
      role="presentation"
      viewBox="0 0 24 24"
      width="1em"
      {...otherProps}
    >
      <path
        d="m19.92 8.95-6.52 6.52c-.77.77-2.03.77-2.8 0L4.08 8.95"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeMiterlimit={10}
        strokeWidth={strokeWidth}
      />
    </svg>
  )
}

const DataTable = ({ tableData, tableFor, data, callBack }) => {

    const {
      columns,
      statusOptions,
      statusColorMap,
      initialVisibleColumns,
      actions
    } = tableData

  const [filterValue, setFilterValue] = React.useState("")
  const [selectedKeys, setSelectedKeys] = React.useState(new Set([]))
  const [visibleColumns, setVisibleColumns] = React.useState(new Set(initialVisibleColumns))
  const [statusFilter, setStatusFilter] = React.useState("all")
  const [rowsPerPage, setRowsPerPage] = React.useState(12)
  const [sortDescriptor, setSortDescriptor] = React.useState({
    column: "age",
    direction: "ascending",
  })
  const [page, setPage] = React.useState(1)

  const hasSearchFilter = Boolean(filterValue)

  const headerColumns = React.useMemo(() => {
    if (visibleColumns === "all") return columns

    return columns.filter((column) => Array.from(visibleColumns).includes(column.uid))
  }, [visibleColumns])

  const filteredItems = React.useMemo(() => {
    let filteredUsers = [...data]

    if (hasSearchFilter) {
      filteredUsers = filteredUsers.filter((user) =>
        user?.name?.toLowerCase().includes(filterValue.toLowerCase()),
      )
    }
    if (statusFilter !== "all" && Array.from(statusFilter).length !== statusOptions.length) {
      filteredUsers = filteredUsers.filter((user) =>
        Array.from(statusFilter).includes(user.status),
      )
    }

    return filteredUsers
  }, [data, filterValue, statusFilter])

  const pages = Math.ceil(filteredItems.length / rowsPerPage) || 1

  const items = React.useMemo(() => {
    const start = (page - 1) * rowsPerPage
    const end = start + rowsPerPage

    return filteredItems.slice(start, end)
  }, [page, filteredItems, rowsPerPage])

  const sortedItems = React.useMemo(() => {
    return [...items].sort((a, b) => {
      const first = a[sortDescriptor.column]
      const second = b[sortDescriptor.column]
      const cmp = first < second ? -1 : first > second ? 1 : 0

      return sortDescriptor.direction === "descending" ? -cmp : cmp
    })
  }, [sortDescriptor, items])

  // modal states
  const {isOpen: isViewModalOpen, onOpen: onViewModalOpen, onOpenChange: onViewModalOpenChange} = useDisclosure()
  const {isOpen: isCreateEditModalOpen, onOpen: onCreateEditModalOpen, onOpenChange: onCreateEditModalOpenChange} = useDisclosure()
  const {isOpen: isDeleteModalOpen, onOpen: onDeleteModalOpen, onOpenChange: onDeleteModalOpenChange} = useDisclosure()
  const [modalType, setModalType] = useState("")

  const [selectedItem, setSelectedItem] = useState(null)

  const handleClickView = (item) => {
    setSelectedItem(null)
    setSelectedItem(item)
    onViewModalOpen()
  }

  const handleClickEdit = (item) => {
    setModalType('')
    setModalType('edit')
    setSelectedItem(null)
    setSelectedItem(item)
    onCreateEditModalOpen()
  }
  const handleClickCreate = (item) => {
    setModalType('')
    setModalType('create')
    setSelectedItem(null)
    setSelectedItem(item)
    onCreateEditModalOpen()
  }

  const handleClickDelete = (item) => {
    setSelectedItem(null)
    setSelectedItem(item)
    onDeleteModalOpen()
  }

  const renderCell = React.useCallback((data, columnKey) => {
    const cellValue = data[columnKey]

    switch (columnKey) {
      case "description":
        const truncatedText = cellValue.length > 100 ? `${cellValue.slice(0, 100)}...` : cellValue;
        return (
            <div className="flex flex-col max-w-[300px]">
              <p className="text-bold text-small capitalize">{truncatedText}</p>
            </div>
        );
      case "members":
        return (
          <div className="flex flex-col gap-1">
            {cellValue?.map((member, idx) => (
              <p key={member._id || idx} className="text-sm text-gray-300">
                {member.fullName}
              </p>
            ))}
          </div>
        )
      case "teams":
        return (
          <div className="flex flex-col gap-1">
            {cellValue?.map((team, idx) => (
              <p key={team._id || idx} className="text-sm text-gray-300">
                {team.name}
              </p>
            ))}
          </div>
        )
      case "status":
        return (
          <Chip className="capitalize" color={statusColorMap[data.status]} size="sm" variant="flat">
            {cellValue}
          </Chip>
        )
      case "actions":
        return (
          <div className="w-full h-full flex flex-row justify-center items-center gap-2">
            <div onClick={()=>{handleClickView(data)}}className={` ${!actions?.view?.isVisible && 'hidden'} p-2 bg-background3 rounded-[12px] hover:cursor-pointer hover:bg-background1`}>
                <Eye  size={16} className="text-yellow-500"/> 
            </div>
            <div onClick={()=>{handleClickEdit(data)}} className={` ${!actions.edit?.isVisible && 'hidden'} p-2 bg-background3 rounded-[12px] hover:cursor-pointer hover:bg-background1`}>
                <Pencil  size={16} className="text-purple-500"/> 
            </div>
            <div onClick={()=>{handleClickDelete(data)}} className={` ${!actions?.delete?.isVisible && 'hidden'} p-2 bg-background3 rounded-[12px] hover:cursor-pointer hover:bg-background1`}>
                <Trash  size={16} className="text-red-500"/> 
            </div>
          </div>
        )
      default:
        if (typeof cellValue === 'object' && cellValue !== null) {
          return cellValue.fullName || cellValue.name || JSON.stringify(cellValue)
        }
        return cellValue
    }
  }, [])

  const onNextPage = React.useCallback(() => {
    if (page < pages) {
      setPage(page + 1)
    }
  }, [page, pages])

  const onPreviousPage = React.useCallback(() => {
    if (page > 1) {
      setPage(page - 1)
    }
  }, [page])

  const onRowsPerPageChange = React.useCallback((e) => {
    setRowsPerPage(Number(e.target.value))
    setPage(1)
  }, [])

  const onSearchChange = React.useCallback((value) => {
    if (value) {
      setFilterValue(value)
      setPage(1)
    } else {
      setFilterValue("")
    }
  }, [])

  const onClear = React.useCallback(() => {
    setFilterValue("")
    setPage(1)
  }, [])

  const topContent = React.useMemo(() => {
    return (
      <div className="flex flex-col gap-4">
        <div className="flex justify-between gap-3 items-end">
          <Input
            isClearable
            className="w-full sm:max-w-[33%]"
            classNames={{
              base: "!shadow-none !bg-background1 !rounded-[16px]",
              inputWrapper:
                "!shadow-none !bg-background3 !border-1 !border-stroke !rounded-[16px] !text-white",
            }}
            placeholder="Search by name..."
            startContent={<SearchIcon />}
            value={filterValue}
            onClear={() => onClear()}
            onValueChange={onSearchChange}
          />
          <div className="flex gap-3">
            <Dropdown
              className="dark"
              classNames={{
                content: "!bg-transparent !border-none !text-white",
                base: "!bg-background3 !border-1 !border-stroke !rounded-[16px]",
                trigger: "!hover:bg-background3",
              }}
            >
              <DropdownTrigger 
                className="hidden sm:flex !bg-background3 !border-1 !border-stroke !rounded-[16px]"
                classNames={{
                  wrapper:
                    "!bg-background3 !border-1 !border-stroke !rounded-[16px]",
                }}
              >
                <Button endContent={<ChevronDownIcon className="text-small" />} variant="flat">
                  Status
                </Button>
              </DropdownTrigger>
              <DropdownMenu
                disallowEmptySelection
                aria-label="Table Columns"
                closeOnSelect={false}
                selectedKeys={statusFilter}
                selectionMode="multiple"
                onSelectionChange={setStatusFilter}
                className="!bg-background3 !rounded-[16px] !text-text2 !border-none !border-stroke"
              >
                {statusOptions.map((status) => (
                  <DropdownItem 
                    key={status.uid} 
                    className="capitalize dark"
                    classNames={{
                      base: "rounded-[8px] hover:!bg-background2 focus:!bg-background2",
                    }}
                  >
                    {capitalize(status.name)}
                  </DropdownItem>
                ))}
              </DropdownMenu>
            </Dropdown>
            <Dropdown
              className="dark"
              classNames={{
                content: "!bg-transparent !border-none !text-white",
                base: "!bg-background3 !border-1 !border-stroke !rounded-[16px]",
                trigger: "!hover:bg-background3",
              }}
            >
              <DropdownTrigger 
                className="hidden sm:flex !bg-background3 !border-1 !border-stroke !rounded-[16px]"
                classNames={{
                  wrapper:
                    "!bg-background3 !border-1 !border-stroke !rounded-[16px]",
                }}
              >
                <Button  
                  endContent={<ChevronDownIcon className="text-small" />} 
                  variant="flat"
                >
                  Columns
                </Button>
              </DropdownTrigger>
              <DropdownMenu
                disallowEmptySelection
                aria-label="Table Columns"
                closeOnSelect={false}
                selectedKeys={visibleColumns}
                selectionMode="multiple"
                onSelectionChange={setVisibleColumns}
                className="!bg-background3 !rounded-[12px] !text-text2 !border-none !border-stroke"
              >
                {columns.map((column) => (
                  <DropdownItem 
                    key={column.uid} 
                    className="capitalize"
                    classNames={{
                      base: "rounded-[8px] hover:!bg-background2 focus:!bg-background2",
                    }}
                  >
                    {capitalize(column.name)}
                  </DropdownItem>
                ))}
              </DropdownMenu>
            </Dropdown>
            <Button onClick={()=>{handleClickCreate(data)}} className="!rounded-[12px]" color="primary" endContent={<PlusIcon />}>
              Add New
            </Button>
          </div>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray2 text-small">Total {data.length} records </span>
        </div>
      </div>
    )
  }, [
    filterValue,
    statusFilter,
    visibleColumns,
    onRowsPerPageChange,
    data.length,
    onSearchChange,
    hasSearchFilter,
  ])

  const bottomContent = React.useMemo(() => {
    return (
      <div className="py-2 px-2 flex justify-between items-center">
        <span className="w-[30%] text-small text-gray2">
          {selectedKeys === "all"
            ? "All items selected"
            : `${selectedKeys.size} of ${filteredItems.length} selected`}
        </span>
        <Pagination
          isCompact
          showControls
          showShadow
          color="primary"
          page={page}
          total={pages}
          onChange={setPage}
          className=""
          classNames={{
            wrapper: "!border-1 border-stroke rounded-[12px]",
            cursor: "!bg-primary shadow-none rounded-none",
            item: "!bg-background2",
            next: "!bg-background3 rounded-[12px]",
            prev: "!bg-background3 rounded-[12px]",
          }}
        />
        <div className="hidden sm:flex w-[30%] justify-end gap-2">
          <Button 
            isDisabled={pages === 1} 
            size="sm" 
            variant="flat" 
            onPress={onPreviousPage}
            className="rounded-[12px] !bg-transparent border-1 border-stroke text-gray1"
          >
            Previous
          </Button>
          <Button 
            isDisabled={pages === 1} 
            size="sm" 
            variant="flat" 
            onPress={onNextPage}
            className="rounded-[12px] !bg-transparent border-1 border-stroke text-gray1"
          >
            Next
          </Button>
        </div>
      </div>
    )
  }, [selectedKeys, items.length, page, pages, hasSearchFilter])

  return (
    <>
      <Table
        isHeaderSticky
        aria-label="Example table with custom cells, pagination and sorting"
        bottomContent={bottomContent}
        bottomContentPlacement="outside"
        classNames={{
            wrapper: "max-h-[650px] !shadow-none !bg-background2 !border-1 !border-stroke !rounded-[16px] !p-0 dark",
            th: "!bg-background3 !rounded-b-none !py-5  ",
            tr: "!border-b-1 !border-stroke last:border-b-0 last:border-none",
        }}
        className="dark"
        // selectedKeys={selectedKeys}
        // selectionMode="multiple"
        topContent={topContent}
        topContentPlacement="outside"
      >
          <TableHeader columns={headerColumns} classNames={{ wrapper: '!bg-background2' }}>
              {(column) => (
                  <TableColumn
                      key={column?.uid}
                      align={column?.uid === "actions" ? "center" : "start"}
                      allowsSorting={column?.sortable}
                  >
                      {column?.name}
                  </TableColumn>
              )}
          </TableHeader>
          <TableBody emptyContent={"No data found"} items={sortedItems}>
              {(item) => (
                  <TableRow key={item?.userId || item?.id || item?._id} className="focus:bg-background3">
                    {(columnKey) => <TableCell>{renderCell(item, columnKey)}</TableCell>}
                  </TableRow>
              )}
          </TableBody>
      </Table>

      <DeleteModal
        isOpen={isDeleteModalOpen}
        onOpenChange={onDeleteModalOpenChange}
        selectedItem={selectedItem}
        module={tableFor}
        callBack={callBack}
      />
      
      {
        tableFor === 'users' ? (
          <>
            <CreateEditUserModal
              isOpen={isCreateEditModalOpen}
              onOpenChange={onCreateEditModalOpenChange}
              selectedItem={selectedItem}
              module={tableFor}
              type={modalType}
              callBack={callBack}
            />
            <ViewUserModal 
              isOpen={isViewModalOpen}
              onOpenChange={onViewModalOpenChange}
              selectedItem={selectedItem}
              module={tableFor}
            />
          </>
        ) : tableFor === 'projects' ? ( 
          <>
            <CreateEditProjectModal
              isOpen={isCreateEditModalOpen}
              onOpenChange={onCreateEditModalOpenChange}
              selectedItem={selectedItem}
              module={tableFor}
              type={modalType}
              callBack={callBack}
            />
            <ViewProjectModal 
              isOpen={isViewModalOpen}
              onOpenChange={onViewModalOpenChange}
              selectedItem={selectedItem}
              module={tableFor}
            />
          </>         
        ) : tableFor === 'teams' ? (
          <>
            <CreateEditTeamModal
              isOpen={isCreateEditModalOpen}
              onOpenChange={onCreateEditModalOpenChange}
              selectedItem={selectedItem}
              module={tableFor}
              type={modalType}
              callBack={callBack}
            />
            <ViewTeamModal
              isOpen={isViewModalOpen}
              onOpenChange={onViewModalOpenChange}
              selectedItem={selectedItem}
              module={tableFor}
            />
          </>
        ) : null
      }

    </>
  )
}

export default DataTable