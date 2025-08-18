import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import UserNavigation from '../components/common/UserNavigation';
import ProfileCard from '../components/common/ProfileCard';
import ChatBox from '../components/common/ChatBox';
import { getCurrentUser } from '../services/userService';


// Interface for user data passed to ChatBox
interface ChatBoxUser {
  _id: string;
  userId: string;
  email: string;
  fullName: string;
}

const UserLayout = () => {
  const [user, setUser] = useState<ChatBoxUser | null>(null);
  const [teamId, setTeamId] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      setLoading(true);
      setError(null);
      try {
        const userData = await getCurrentUser();
        setUser({
          _id: userData._id,
          userId: userData.userId,
          email: userData.email,
          fullName: userData.fullName || 'User', // Default if fullName is undefined
        });
        setTeamId(userData.teamId); // teamId is optional in User schema
      } catch (err) {
        setError('Failed to load user profile.');
        console.error('Error fetching user:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  if (loading) {
    return <div>Loading user profile...</div>;
  }

  if (error || !user) {
    return <div>{error || 'User not found.'}</div>;
  }

  return (
    <div className="w-full max-w-[1440px] h-screen flex flex-row justify-center items-center gap-4 py-4">
      <div className="w-1/4 h-full flex flex-col justify-start items-center gap-4">
        <ProfileCard />
        <ChatBox currentUser={user} teamId={teamId} />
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