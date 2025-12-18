import React from 'react';
import { ChatHeader } from './ChatHeader';
import { ChatMessages } from './ChatMessages';
import { ChatInput } from './ChatInput';

export const ChatContainer = ({
                                  messages,
                                  isLoading,
                                  location,
                                  messagesEndRef,
                                  onSend
                              }) => {
    return (
        <div className="w-full max-w-5xl bg-zinc-900 rounded-xl shadow-2xl border border-zinc-800 overflow-hidden flex flex-col" style={{ height: '92vh' }}>
            <ChatHeader />
            <ChatMessages
                messages={messages}
                isLoading={isLoading}
                location={location}
                messagesEndRef={messagesEndRef}
            />
            <ChatInput
                onSend={onSend}
                location={location}
                isLoading={isLoading}
                disabled={!location}
            />
        </div>
    );
};