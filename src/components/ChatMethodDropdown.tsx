import { useState } from "react";

interface ChatMethodDropdownProps {
    options: string[];
    value: string;
    onChange: (val: string) => void;
}

const ChatMethodDropdown: React.FC<ChatMethodDropdownProps> = ({ options, value, onChange }) => {
    const [showDropdown, setShowDropdown] = useState(false);

    return (
        <div className="relative inline-block w-22">

            <button
                onClick={() => setShowDropdown((prev) => !prev)}
                className="w-full flex items-center justify-between bg-background2 text-gray2 text-sm border border-stroke rounded-lg px-3 py-1.5 focus:outline-none hover:border-gray2 transition-colors"
            >
                {value}
                <svg
                    className={`w-4 h-4 text-gray2 transition-transform duration-200 ${showDropdown ? "rotate-180" : "rotate-0"}`}
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {showDropdown && (
                <div className="absolute right-0 mt-1 w-full bg-background3 border border-stroke rounded-lg shadow-lg z-10 overflow-hidden">
                    {options.map((option) => (
                        <div
                            key={option}
                            onClick={() => {
                                onChange(option);
                                setShowDropdown(false);
                            }}
                            className={`px-3 py-2 text-sm cursor-pointer transition-colors duration-150 
                ${value === option ? "bg-gray3 text-white" : "text-gray2"} 
                hover:bg-primary hover:text-white`}
                        >
                            {option}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ChatMethodDropdown;
