import React from 'react';
import { MapPin } from 'lucide-react';

export const ChatHeader = () => {
    return (
        <div className="bg-zinc-900 border-b border-zinc-800 text-white px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-500/10 rounded-lg">
                    <MapPin className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                    <h1 className="text-xl font-semibold text-zinc-100">Location Assistant</h1>
                    <p className="text-zinc-500 text-sm">Powered by Gemini AI</p>
                </div>
            </div>
        </div>
    );
};