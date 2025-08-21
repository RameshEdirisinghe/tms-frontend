export const userDataTable = {
    columns: [
        { name: "USER ID", uid: "userId", sortable: true },
        { name: "FULL NAME", uid: "fullName", sortable: true },
        { name: "EMAIL", uid: "email" },
        { name: "CONTACT", uid: "contactNumber"},
        { name: "UNIVERSITY", uid: "university"},
        { name: "TEAM ID", uid: "teamId"},
        { name: "JOB ROLE", uid: "jobRole" },
        { name: "POSITION", uid: "position" },
        { name: "USER ROLE", uid: "userRole" },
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
        "userId",
        "fullName",
        "email",
        "contactNumber",
        "university",
        // "teamId",
        "jobRole",
        "position",
        "userRole",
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