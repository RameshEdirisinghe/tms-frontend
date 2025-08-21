export const teamDataTable = {
    columns: [
        { name: "TEAM NAME", uid: "name", sortable: true },
        { name: "SUPERVISOR ID", uid: "supervisorId", sortable: true },
        { name: "MEMBERS", uid: "members" },
        { name: "ACTIONS", uid: "actions" },
    ],
    statusOptions: [
        { name: "Active", uid: "active" },
        { name: "Blocked", uid: "blocked" },
    ],
    statusColorMap: {
        active: "success",
        blocked: "danger",
    },
    initialVisibleColumns: [
        "name",
        "supervisorId",
        "members",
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