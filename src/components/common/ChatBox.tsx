import { useState, useRef, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { Spinner } from "@heroui/react";
import ChatMethodDropdown from "../ChatMethodDropdown.tsx";

interface Sender {
    _id: string;
    userId: string;
    email: string;
    fullName: string;
}

interface Message {
    id: number;
    text: string;
    sender: "user" | "other";
    senderInfo?: Sender;
    date: string;
    time?: string;
}

const COLORS = [
    "#F87171",
    "#FBBF24",
    "#34D399",
    "#60A5FA",
    "#A78BFA",
    "#F472B6",
    "#FCD34D",
];

const getColorForName = (name: string) => {
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % COLORS.length;
    return COLORS[index];
};

const ChatBox = () => {
    const [loading, setLoading] = useState(true);
    const [teamMessages, setTeamMessages] = useState<Message[]>([]);
    const [adminMessages, setAdminMessages] = useState<Message[]>([]);
    const [input, setInput] = useState("");
    const [selectedOption, setSelectedOption] = useState<"Team" | "Admin">("Team");
    const [switchingChat, setSwitchingChat] = useState(false);

    const scrollRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLTextAreaElement>(null);

    const messages = selectedOption === "Team" ? teamMessages : adminMessages;
    const setMessages = selectedOption === "Team" ? setTeamMessages : setAdminMessages;

    useEffect(() => {
        // Simulate API call
        setTimeout(() => {
            setTeamMessages([
                {
                    id: 1,
                    text: "Hey team, let's finalize the report today.",
                    sender: "other",
                    senderInfo: {
                        _id: "1",
                        userId: "RSEM0002",
                        email: "user@example.com",
                        fullName: "Nipun Sathsara",
                    },
                    date: "Jul 4, 2025",
                    time: "10:30",
                },
                {
                    id: 2,
                    text: "Sure, I'll start working on it now.",
                    sender: "other",
                    senderInfo: {
                        _id: "2",
                        userId: "RSEM0003",
                        email: "user2@example.com",
                        fullName: "Aloka Perera",
                    },
                    date: "Jul 4, 2025",
                    time: "10:32",
                },
                {
                    id: 3,
                    text: "Great! We’ll review at 3 PM.",
                    sender: "user",
                    senderInfo: {
                        _id: "0",
                        userId: "ME",
                        email: "me@example.com",
                        fullName: "You",
                    },
                    date: "Jul 4, 2025",
                    time: "10:35",
                },
            ]);

            setAdminMessages([
                {
                    id: 1,
                    text: "Hello, I need help with my account setup.",
                    sender: "user",
                    senderInfo: {
                        _id: "0",
                        userId: "ME",
                        email: "me@example.com",
                        fullName: "You",
                    },
                    date: "Jul 5, 2025",
                    time: "09:15",
                },
                {
                    id: 2,
                    text: "Sure, please provide your registered email.",
                    sender: "other",
                    senderInfo: {
                        _id: "1",
                        userId: "RSEM0001",
                        email: "main.residue@gmail.com",
                        fullName: "TMS Manager",
                    },
                    date: "Jul 5, 2025",
                    time: "09:17",
                },
                {
                    id: 3,
                    text: "user@example.com",
                    sender: "user",
                    senderInfo: {
                        _id: "0",
                        userId: "ME",
                        email: "me@example.com",
                        fullName: "You",
                    },
                    date: "Jul 5, 2025",
                    time: "09:18",
                },
            ]);

            setLoading(false);
        }, 1500);
    }, []);

    const handleSend = () => {
        if (!input.trim()) return;

        const now = new Date();
        const hours = now.getHours().toString().padStart(2, "0");
        const minutes = now.getMinutes().toString().padStart(2, "0");
        const timeString = `${hours}:${minutes}`;

        setMessages((prev) => [
            ...prev,
            {
                id: prev.length + 1,
                text: input,
                sender: "user",
                senderInfo: {
                    _id: "0",
                    userId: "ME",
                    email: "me@example.com",
                    fullName: "You",
                },
                date: "Today",
                time: timeString,
            },
        ]);

        setInput("");
        if (inputRef.current) inputRef.current.style.height = "auto";
    };

    useEffect(() => {
        if (!switchingChat && scrollRef.current) {
            scrollRef.current.scrollTo({
                top: scrollRef.current.scrollHeight,
                behavior: "smooth",
            });
        }
    }, [messages, switchingChat]);

    return (
        <div className="w-full max-w-md h-[500px] bg-background2 rounded-[16px] border border-stroke flex flex-col overflow-hidden">
            {/* Chat Header */}
            <div className="px-3 pt-3 flex flex-col">
                <div className="flex items-center justify-between mb-3">
                    <h1 className="text-white text-xl font-semibold">
                        Chat with {selectedOption}
                    </h1>
                    <ChatMethodDropdown
                        options={["Team", "Admin"]}
                        value={selectedOption}
                        onChange={(val) => {
                            setSwitchingChat(true);
                            setSelectedOption(val as "Team" | "Admin");
                            setTimeout(() => setSwitchingChat(false), 700);
                        }}
                    />
                </div>
                <div className="border-b border-stroke"></div>
            </div>

            {/* Messages */}
            <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto px-4 pb-4 pt-2 flex flex-col gap-2 scrollbar-thin"
            >
                {loading ? (
                    <div className="flex-1 flex items-center justify-center">
                        <Spinner color="primary" style={{ transform: "scale(1.5)" }} />
                    </div>
                ) : (
                    messages.map((msg, index) => (
                        <div key={msg.id} className="flex flex-col gap-1 self-stretch">
                            {(index === 0 || messages[index - 1].date !== msg.date) && (
                                <div className="text-gray2 text-xs text-center my-2">
                                    {(() => {
                                        const msgDate = new Date(msg.date);
                                        const today = new Date();
                                        const isToday =
                                            msgDate.getDate() === today.getDate() &&
                                            msgDate.getMonth() === today.getMonth() &&
                                            msgDate.getFullYear() === today.getFullYear();
                                        return isToday ? "Today" : msg.date;
                                    })()}
                                </div>
                            )}

                            <div
                                className={`relative max-w-[80%] px-4 py-2 mb-2 rounded-xl text-sm break-words whitespace-pre-wrap ${
                                    msg.sender === "user"
                                        ? "bg-primary text-white self-end"
                                        : "bg-background3 border border-gray3 text-gray1 self-start"
                                }`}
                            >
                                {selectedOption === "Team" &&
                                    msg.senderInfo &&
                                    msg.sender !== "user" && (
                                        <span
                                            className="block mb-1 text-xs"
                                            style={{
                                                color: getColorForName(
                                                    msg.senderInfo.fullName.split(" ")[0]
                                                ),
                                            }}
                                        >
                                            {msg.senderInfo.fullName.split(" ")[0]}
                                        </span>
                                    )}
                                <span className="block">{msg.text}</span>
                                {msg.time && (
                                    <span
                                        className={`text-gray2 text-xs mt-1 block ${
                                            msg.sender === "user"
                                                ? "text-right"
                                                : "text-left"
                                        }`}
                                    >
                                        {msg.time}
                                    </span>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Input */}
            {!loading && (
                <div className="mb-3 mx-3 p-2 flex items-end gap-1 bg-background3 border border-gray3 rounded-2xl">
                    <textarea
                        ref={inputRef}
                        placeholder="Type a message..."
                        className="flex-1 px-3 py-2 rounded-2xl text-white placeholder-gray2 resize-none focus:outline-none overflow-hidden"
                        value={input}
                        onChange={(e) => {
                            setInput(e.target.value);
                            requestAnimationFrame(() => {
                                e.target.style.height = "auto";
                                e.target.style.height = `${e.target.scrollHeight}px`;
                            });
                        }}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" && !e.shiftKey) {
                                e.preventDefault();
                                handleSend();
                            }
                        }}
                        rows={1}
                    />
                    <button
                        onClick={handleSend}
                        className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center hover:bg-primaryShade transition-all text-white"
                    >
                        <ArrowRight size={20} />
                    </button>
                </div>
            )}
        </div>
    );
};

export default ChatBox;
