import { iconConfig } from "./icons"

export const menuData = {
  // user navigation menu data
  userMenu: [
    {
      name: "Dashboard",
      path: "/user",
      icon: iconConfig.navIcons.dashboard,
    },
    {
      name: "Projects",
      path: "/user/projects",
      icon: iconConfig.navIcons.projects,
    },
    {
      name: "Activity Log",
      path: "/user/activity-log",
      icon: iconConfig.navIcons.activityLog,
    },
    {
      name: "Documents",
      path: "/user/documents",
      icon: iconConfig.navIcons.documents,
    },
    {
      name: "Announcements",
      path: "/user/announcements",
      icon: iconConfig.navIcons.announcements,
    },
    // {
    //   name: "Company",
    //   path: "/user/company",
    //   icon: iconConfig.navIcons.company,
    // },
  ],

  // admin navigation menu data
  adminMenu: [
    {
      name: "Dashboard",
      path: "/admin",
      icon: iconConfig.navIcons.dashboard,
    },
    {
      name: "Teams",
      path: "/admin/teams",
      icon: iconConfig.navIcons.projects,
    },
    {
      name: "Projects",
      path: "/admin/projects",
      icon: iconConfig.navIcons.activityLog,
    },
    {
      name: "Documents",
      path: "/admin/documents",
      icon: iconConfig.navIcons.documents,
    },
    {
      name: "Announcements",
      path: "/admin/announcements",
      icon: iconConfig.navIcons.announcements,
    },
    {
      name: "Company",
      path: "/admin/company",
      icon: iconConfig.navIcons.company,
    },
    {
      name: "Chats",
      path: "/admin/chats",
      icon: iconConfig.navIcons.chat,
    },
    {
      name: "Users",
      path: "/admin/users",
      icon: iconConfig.navIcons.employees,
    },
  ],
}
