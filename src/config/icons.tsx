import {
    LayoutDashboard,
    FolderGit2,
    ScrollText,
    FileText,
    Megaphone,
    Building2
} from 'lucide-react'
import Logo from '../assets/logo.svg'

export const iconConfig = {
    logo: Logo,
    navIcons: {
        dashboard: <LayoutDashboard/>,
        projects: <FolderGit2/>,
        activityLog: <ScrollText/>,
        documents: <FileText/>,
        announcements: <Megaphone/>,
        company: <Building2/>,
    }
}