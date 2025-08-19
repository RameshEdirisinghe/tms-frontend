import {useState, useEffect} from 'react';
import {Outlet} from 'react-router-dom';
import UserNavigation from '../components/common/UserNavigation';
import ProfileCard from '../components/common/ProfileCard';
import ChatBox from '../components/common/ChatBox';
import {getCurrentUser} from '../services/userService';

interface ChatBoxUser {
    _id: string;
    userId: string;
    email: string;
    fullName: string;
}

export interface TeamMember {
    profilePic: string;
    _id: string;
    fullName?: string;
    userId?: string;
}

export interface Team {
    _id: string;
    name: string;
    supervisorId: string;
    members: TeamMember[];
}

export interface ProfileCardUser {
    _id: string;
    userId: string;
    email: string;
    fullName: string;
    jobRole?: string;
    university?: string;
    position?: string;
    teamId?: Team | null;
    isTeamLeader?: boolean;
    isDeleted?: boolean;
    profilePic?: string | null;
    contactNumber?: string;
    userRole?: string;
}

const UserLayout = () => {
    const [profileUser, setProfileUser] = useState<ProfileCardUser | null>(null);
    const [chatUser, setChatUser] = useState<ChatBoxUser | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchUser = async () => {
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
                    teamId: typeof userData.teamId === 'string'
                        ? {_id: userData.teamId, name: '', supervisorId: '', members: []}
                        : userData.teamId || null,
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
            } catch (err) {
                console.error('Error fetching user:', err);
                setError('Failed to load user profile.');
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, []);

    if (loading) {
        return <div className="text-center mt-20">Loading user profile...</div>;
    }

    if (error || !profileUser || !chatUser) {
        return <div className="text-center mt-20 text-red-500">{error || 'User not found.'}</div>;
    }

    return (
        <div className="w-full max-w-[1440px] h-screen flex flex-row justify-center items-start gap-4 py-4">
            {/* Left Column: Profile + Chat */}
            <div className="w-1/4 h-full flex flex-col justify-start items-center gap-4">
                <ProfileCard user={profileUser}/>
                {profileUser.teamId && (
                    <ChatBox currentUser={chatUser} teamId={profileUser.teamId._id}/>
                )}
            </div>

            {/* Right Column: Navigation + Outlet */}
            <div className="w-3/4 h-full flex flex-col justify-start items-start gap-4">
                <UserNavigation/>
                <div className="w-full grow flex justify-center items-start overflow-y-auto">
                    <Outlet/>
                </div>
            </div>
        </div>
    );
};

export default UserLayout;
