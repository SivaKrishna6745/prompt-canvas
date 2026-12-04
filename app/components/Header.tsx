'use client';

import { PanelLeftClose, PanelRightClose, PenBox, Sparkles } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
    onNewChat: () => void;
}

const Header = ({ onNewChat }: HeaderProps) => {
    const [isNavOpen, setIsNavOpen] = useState(false);

    return (
        <>
            {/* Desktop Header */}
            <header
                className={`hidden md:flex flex-col gap-4 py-2 bg-slate-800/80 h-screen p-2 sticky top-0 transition-all duration-300 ease-in-out overflow-hidden ${isNavOpen ? 'w-64' : 'w-16'}`}
            >
                <div className="flex justify-between items-center">
                    <div className="flex gap-2 p-2">
                        <Sparkles size={24} />
                        <span
                            className={`font-bold tracking-wider text-md hidden whitespace-nowrap ${isNavOpen ? 'md:block opacity-100' : 'md:hidden opacity-0'} transition-opacity duration-200`}
                        >
                            PromptCanvas
                        </span>
                    </div>

                    {isNavOpen && (
                        <PanelLeftClose
                            size={36}
                            onClick={() => setIsNavOpen(false)}
                            className="cursor-pointer hover:bg-gray-600 hover:rounded-full p-2"
                        />
                    )}
                </div>
                <button
                    className="flex items-center gap-3 w-full p-2 cursor-pointer hover:bg-gray-600 rounded-full text-sm"
                    onClick={onNewChat}
                >
                    <PenBox size={20} className="cursor-pointer shrink-0" />
                    <div
                        className={`hidden whitespace-nowrap ${isNavOpen ? 'md:block opacity-100' : 'md:hidden opacity-0'} transition-opacity duration-200`}
                    >
                        New Chat
                    </div>
                </button>
                {!isNavOpen && (
                    <PanelRightClose
                        size={36}
                        onClick={() => setIsNavOpen(true)}
                        className="cursor-pointer hover:bg-gray-600 hover:rounded-full p-2"
                    />
                )}
            </header>

            {/* Mobile Header */}
            <header className="block md:hidden bg-slate-800/80 p-4 h-screen sticky top-0">
                <div className="flex flex-col gap-8 justify-between">
                    <Sparkles size={24} />
                    <PenBox size={24} className="cursor-pointer" onClick={onNewChat} />
                </div>
            </header>
        </>
    );
};

export default Header;
