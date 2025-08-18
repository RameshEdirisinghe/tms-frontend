import {
    LayoutDashboard,
    FolderGit2,
    ScrollText,
    FileText,
    Megaphone,
    Building2,
    MessageSquareMore,
    UsersRound,

    Plus
} from 'lucide-react'
import Logo from '../assets/logo.svg'

export const iconConfig = {
    logo: Logo,
    navIcons: {
        dashboard: <LayoutDashboard size={18}/>,
        projects: <FolderGit2 size={18}/>,
        activityLog: <ScrollText size={18}/>,
        documents: <FileText size={18}/>,
        announcements: <Megaphone size={18}/>,
        company: <Building2 size={18}/>,
        chat: <MessageSquareMore size={18}/>,
        employees: <UsersRound size={18}/>,
    },

    utils: {
        add: <Plus size={24}/>,
    }
}