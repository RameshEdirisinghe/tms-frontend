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

export interface ProfileCardUser {
    _id: string;
    userId: string;
    email: string;
    fullName: string;
    jobRole: string;
    university: string;
    position: string;
    teamId: string | null;
    isTeamLeader: boolean;
    isDeleted: boolean;
    profilePic: string | null;
    contactNumber: string;
    userRole: string;
}

const UserLayout = () => {
    const [profileUser, setProfileUser] = useState<ProfileCardUser | null>(null);
    const [chatUser, setChatUser] = useState<ChatBoxUser | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchUser = async () => {
            setLoading(true);
            setError(null);
            try {
                const userData = await getCurrentUser();

                setProfileUser({
                    _id: userData._id,
                    userId: userData.userId,
                    email: userData.email,
                    fullName: userData.fullName || "User",
                    jobRole: userData.jobRole || "N/A",
                    university: userData.university || "N/A",
                    position: userData.position || "N/A",
                    teamId: userData.teamId || null,
                    isTeamLeader: userData.isTeamLeader || false,
                    isDeleted: userData.isDeleted || false,
                    profilePic: userData.profilePic || null,
                    contactNumber: userData.contactNumber || "N/A",
                    userRole: userData.userRole || "User",
                });

                setChatUser({
                    _id: userData._id,
                    userId: userData.userId,
                    email: userData.email,
                    fullName: userData.fullName || "User",
                });
            } catch (err) {
                setError("Failed to load user profile.");
                console.error("Error fetching user:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, []);

    if (loading) return <div>Loading user profile...</div>;
    if (error || !profileUser || !chatUser) return <div>{error || "User not found."}</div>;

    return (
        <div className="w-full max-w-[1440px] h-screen flex flex-row justify-center items-center gap-4 py-4">
            <div className="w-1/4 h-full flex flex-col justify-start items-center gap-4">
                <ProfileCard user={profileUser} />
                <ChatBox currentUser={chatUser} teamId={profileUser.teamId || undefined} />
            </div>
            <div className="w-3/4 h-full flex flex-col justify-center items-start gap-4">
                <UserNavigation />
                <div className="w-full grow flex justify-center items-center overflow-y-auto">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default UserLayout;
