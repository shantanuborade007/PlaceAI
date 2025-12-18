import React from 'react';
import { MapPin, Loader2 } from 'lucide-react';
import { MessageBubble } from './MessageBubble';

export const ChatMessages = ({ messages, isLoading, location, messagesEndRef }) => {
    return (
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-zinc-950">
            {messages.length === 0 && (
                <div className="text-center text-zinc-600 mt-20">
                    <div className="inline-flex p-4 bg-zinc-900 rounded-2xl mb-4">
                        <MapPin className="w-12 h-12 text-emerald-500/30" />
                    </div>
                    <p className="text-lg text-zinc-400">Start a location-aware conversation</p>
                    <p className="text-sm mt-2 text-zinc-600">
                        All responses tailored to {location}
                    </p>
                </div>
            )}

            {messages.map((msg, idx) => (
                <MessageBubble key={idx} message={msg} location={location} />
            ))}

            {isLoading && (
                <div className="flex justify-start">
                    <div className="bg-zinc-800 border border-zinc-700 rounded-2xl px-5 py-3 flex items-center gap-3">
                        <Loader2 className="w-4 h-4 animate-spin text-emerald-400" />
                        <span className="text-zinc-400 text-sm">Analyzing...</span>
                    </div>
                </div>
            )}

            <div ref={messagesEndRef} />
        </div>
    );
};