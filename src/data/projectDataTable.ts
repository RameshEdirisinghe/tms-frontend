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
}