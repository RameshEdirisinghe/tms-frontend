export const projectDataTable = {
    columns: [
        { name: "TITLE", uid: "title", sortable: true },
        { name: "DESCRIPTION", uid: "description" },
        { name: "TEAMS", uid: "teams"},
        { name: "CREATED AT", uid: "createdAt" },
        // { name: "CREATED BY", uid: "createdBy" },
        // { name: "UPDATED AT", uid: "updatedAt" },
        // { name: "UPDATED BY", uid: "updatedBy" },
        { name: "STATUS", uid: "status", sortable: true },
        { name: "ACTIONS", uid: "actions" },
    ],
    statusOptions: [
        { name: "Active", uid: "active" },
        { name: "Inactive", uid: "inactive" },
    ],
    statusColorMap: {
        active: "success",
        inactive: "danger",
        vacation: "warning",
    },
    initialVisibleColumns: [
        "title",
        "description",
        "teams",
        "createdAt",
        "status",
        "actions",
    ],
    actions: {
        view: {
            name: "View",
            key: "view",
            isVisible: true,
        },
        edit: {
            name: "Edit",
            key: "edit",
            isVisible: true,
        },
        delete: {
            name: "Delete",
            key: "delete",
            isVisible: true,
        },
    },
    data: [
        {
            id: 1,
            title: "Property Management System",
            description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
            teams: "Blue Team",
            createdAt: "Aug 18, 2025",
            status: "active",
            age: "29",
        },
        {
            id: 2,
            title: "Learning Management System",
            description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
            teams: "Red Team",
            createdAt: "Aug 18, 2025",
            status: "active",
            age: "29",
        },
    ]
}