import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import UserNavigation from '../components/common/UserNavigation';
import ProfileCard from '../components/common/ProfileCard';
import ChatBox from '../components/common/ChatBox';
import { getCurrentUser } from '../services/userService';
import ImageUploadModal from "../components/ImageUploadModal.tsx";
import { Spinner } from "@heroui/react";

interface Team {
    _id: string;
    name: string;
    supervisorId: string;
    members: string[];
}
export interface ProfileCardUser {
    _id: string;
    userId: string;
    email: string;
    fullName: string;
    jobRole: string;
    university: string;
    position: string;
    teamId: Team | null;
    isTeamLeader: boolean;
    isDeleted: boolean;
    profilePic: string | null;
    contactNumber: string;
    userRole: string;
}
interface ChatBoxUser {
    _id: string;
    userId: string;
    email: string;
    fullName: string;
}

const UserLayout = () => {
    const [profileUser, setProfileUser] = useState<ProfileCardUser | null>(null);
    const [chatUser, setChatUser] = useState<ChatBoxUser | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [showImageModal, setShowImageModal] = useState(false);

    const fetchUserData = async () => {
        setLoading(true);
        try {
            const userData = await getCurrentUser();
            setProfileUser({
                _id: userData._id,
                userId: userData.userId,
                email: userData.email,
                fullName: userData.fullName || 'User',
                jobRole: userData.jobRole || 'N/A',
                university: userData.university || 'N/A',
                position: userData.position || 'N/A',
                teamId: userData.teamId || null,
                isTeamLeader: userData.isTeamLeader ?? false,
                isDeleted: userData.isDeleted ?? false,
                profilePic: userData.profilePic || null,
                contactNumber: userData.contactNumber || 'N/A',
                userRole: userData.userRole || 'User',
            });
            setChatUser({
                _id: userData._id,
                userId: userData.userId,
                email: userData.email,
                fullName: userData.fullName || 'User',
            });
            if (userData.userId) {
                localStorage.setItem("companyId", userData.userId);
            }
            if (!userData.profilePic) {
                setShowImageModal(true);
            }
        } catch (err) {
            console.error(err);
            setError('Failed to load user profile.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUserData();
    }, []);

    const handleImageSave = async () => {
        setShowImageModal(false);
        await fetchUserData();
    };

    if (loading)
        return (
            <div className="w-full h-screen flex justify-center items-center">
                <Spinner color="primary" style={{ transform: 'scale(1.5)' }} />
            </div>
        );

    if (error || !profileUser || !chatUser)
        return (
            <div className="w-full h-screen flex justify-center items-center text-red-500">
                {error || 'User not found.'}
            </div>
        );

    return (
        <>
            <ImageUploadModal
                isOpen={showImageModal}
                onClose={() => setShowImageModal(false)}
                onSave={handleImageSave}
                user={profileUser}
            />
            <div className="w-full max-w-[1440px] h-screen flex flex-row justify-center items-start gap-4 py-4">
                <div className="w-1/4 h-full flex flex-col justify-start items-center gap-4">
                    <ProfileCard user={profileUser} onEditImage={() => setShowImageModal(true)} />
                    <ChatBox currentUser={chatUser} teamId={profileUser.teamId ? profileUser.teamId._id : undefined} />
                </div>
                <div className="w-3/4 h-full flex flex-col justify-start items-start gap-4">
                    <UserNavigation />
                    <div className="w-full grow flex justify-center items-start overflow-y-auto">
                        <Outlet />
                    </div>
                </div>
            </div>
        </>
    );
};

export default UserLayout;



// import { useState, useEffect } from 'react';
// import { Outlet } from 'react-router-dom';
// import UserNavigation from '../components/common/UserNavigation';
// import ProfileCard from '../components/common/ProfileCard';
// import ChatBox from '../components/common/ChatBox';
// import { getCurrentUser } from '../services/userService';
// import ImageUploadModal from "../components/ImageUploadModal.tsx";
// import { Spinner } from "@heroui/react"; // Import Spinner
//
// interface Team {
//     _id: string;
//     name: string;
//     supervisorId: string;
//     members: string[];
// }
//
// export interface ProfileCardUser {
//     _id: string;
//     userId: string;
//     email: string;
//     fullName: string;
//     jobRole: string;
//     university: string;
//     position: string;
//     teamId: Team | null;
//     isTeamLeader: boolean;
//     isDeleted: boolean;
//     profilePic: string | null;
//     contactNumber: string;
//     userRole: string;
// }
//
// interface ChatBoxUser {
//     _id: string;
//     userId: string;
//     email: string;
//     fullName: string;
// }
//
// const UserLayout = () => {
//     const [profileUser, setProfileUser] = useState<ProfileCardUser | null>(null);
//     const [chatUser, setChatUser] = useState<ChatBoxUser | null>(null);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState<string | null>(null);
//     const [showImageModal, setShowImageModal] = useState(false);
//
//     const fetchUserData = async () => {
//         setLoading(true);
//         try {
//             const userData = await getCurrentUser();
//             setProfileUser({
//                 _id: userData._id,
//                 userId: userData.userId,
//                 email: userData.email,
//                 fullName: userData.fullName || 'User',
//                 jobRole: userData.jobRole || 'N/A',
//                 university: userData.university || 'N/A',
//                 position: userData.position || 'N/A',
//                 teamId: userData.teamId || null,
//                 isTeamLeader: userData.isTeamLeader ?? false,
//                 isDeleted: userData.isDeleted ?? false,
//                 profilePic: userData.profilePic || null,
//                 contactNumber: userData.contactNumber || 'N/A',
//                 userRole: userData.userRole || 'User',
//             });
//             setChatUser({
//                 _id: userData._id,
//                 userId: userData.userId,
//                 email: userData.email,
//                 fullName: userData.fullName || 'User',
//             });
//             if (userData.userId) {
//                 localStorage.setItem("companyId", userData.userId);
//             }
//             if (!userData.profilePic) {
//                 setShowImageModal(true);
//             }
//         } catch (err) {
//             console.error(err);
//             setError('Failed to load user profile.');
//         } finally {
//             setLoading(false);
//         }
//     };
//
//     useEffect(() => {
//         fetchUserData();
//
//         const handleKeyDown = (e: KeyboardEvent) => {
//             if (e.key === 'F12') e.preventDefault();
//             if (e.ctrlKey && e.shiftKey && e.key.toUpperCase() === 'I') e.preventDefault();
//             if (e.ctrlKey && e.shiftKey && e.key.toUpperCase() === 'J') e.preventDefault();
//             if (e.ctrlKey && e.key.toUpperCase() === 'U') e.preventDefault();
//         };
//
//         const handleContextMenu = (e: MouseEvent) => {
//             e.preventDefault();
//         };
//
//         document.addEventListener('keydown', handleKeyDown);
//         document.addEventListener('contextmenu', handleContextMenu);
//
//         return () => {
//             document.removeEventListener('keydown', handleKeyDown);
//             document.removeEventListener('contextmenu', handleContextMenu);
//         };
//     }, []);
//
//     const handleImageSave = async () => {
//         setShowImageModal(false);
//         await fetchUserData();
//     };
//
//     if (loading)
//         return (
//             <div className="w-full h-screen flex justify-center items-center">
//                 <Spinner color="primary" style={{ transform: 'scale(1.5)' }} />
//             </div>
//         );
//
//     if (error || !profileUser || !chatUser)
//         return (
//             <div className="w-full h-screen flex justify-center items-center text-red-500">
//                 {error || 'User not found.'}
//             </div>
//         );
//
//     return (
//         <>
//             <ImageUploadModal
//                 isOpen={showImageModal}
//                 onClose={() => setShowImageModal(false)}
//                 onSave={handleImageSave}
//                 user={profileUser}
//             />
//             <div className="w-full max-w-[1440px] h-screen flex flex-row justify-center items-start gap-4 py-4">
//                 <div className="w-1/4 h-full flex flex-col justify-start items-center gap-4">
//                     <ProfileCard user={profileUser} onEditImage={() => setShowImageModal(true)} />
//                     <ChatBox currentUser={chatUser} teamId={profileUser.teamId ? profileUser.teamId._id : undefined} />
//                 </div>
//                 <div className="w-3/4 h-full flex flex-col justify-start items-start gap-4">
//                     <UserNavigation />
//                     <div className="w-full grow flex justify-center items-start overflow-y-auto">
//                         <Outlet />
//                     </div>
//                 </div>
//             </div>
//         </>
//     );
// };
//
// export default UserLayout;
