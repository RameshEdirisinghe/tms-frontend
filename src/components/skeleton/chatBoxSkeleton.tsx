import { FC } from 'react';

interface ChatBoxSkeletonProps {
  // No props needed for skeleton
}

const ChatBoxSkeleton: FC<ChatBoxSkeletonProps> = () => {
  return (
    <div className="flex-1 overflow-y-auto px-4 pb-4 pt-2 flex flex-col gap-2 scrollbar-thin">
      {/* Date Separator Placeholder */}
      <div className="h-4 w-20 bg-gray3 rounded mx-auto my-2 animate-pulse"></div>


      <div className="flex flex-col gap-4">

        {/* Other Message (Left) */}
        <div className="self-start max-w-[80%]">
          <div className="h-12 w-64 bg-background3 border border-gray3 rounded-xl animate-pulse"></div>
        </div>
        {/* Another User Message (Right) */}
        <div className="self-end max-w-[80%]">
          <div className="h-12 w-32 bg-primary/50 rounded-xl animate-pulse"></div>
        </div>
        <div className="self-start max-w-[80%]">
          <div className="h-12 w-48 bg-background3 border border-gray3 rounded-xl animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};

export default ChatBoxSkeleton;