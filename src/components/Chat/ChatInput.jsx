import React, { useState } from 'react';
import { Send } from 'lucide-react';

export const ChatInput = ({ onSend, location, isLoading, disabled }) => {
    const [input, setInput] = useState('');

    const handleSend = () => {
        if (input.trim()) {
            onSend(input);
            setInput('');
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="border-t border-zinc-800 bg-zinc-900 p-4">
            <div className="flex gap-3">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder={location ? `Ask about ${location}...` : 'Set a location first...'}
                    disabled={disabled || isLoading}
                    className="flex-1 p-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent disabled:bg-zinc-800/50 disabled:cursor-not-allowed text-zinc-100 placeholder-zinc-500 text-sm"
                />
                <button
                    onClick={handleSend}
                    disabled={!input.trim() || disabled || isLoading}
                    className="bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-emerald-500 disabled:bg-zinc-700 disabled:cursor-not-allowed transition-colors flex items-center gap-2 shadow-lg shadow-emerald-900/30"
                >
                    <Send className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
};