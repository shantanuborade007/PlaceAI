import { useState, useRef, useEffect } from 'react';
import { GeminiService } from '../services/geminiService';
import { MESSAGE_ROLES } from '../utils/constants';

export const useChat = () => {
    const [messages, setMessages] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const addMessage = (role, content) => {
        const newMessage = {
            role,
            content,
            timestamp: new Date()
        };
        setMessages(prev => [...prev, newMessage]);
    };

    const sendMessage = async (input, location) => {
        if (!input.trim() || !location) return;

        addMessage(MESSAGE_ROLES.USER, input);
        setIsLoading(true);

        try {
            const geminiService = new GeminiService();
            const response = await geminiService.sendMessage(input, location);
            addMessage(MESSAGE_ROLES.ASSISTANT, response);
        } catch (error) {
            console.error('Chat error:', error);
            addMessage(MESSAGE_ROLES.ERROR, `Error: ${error.message}`);
        } finally {
            setIsLoading(false);
        }
    };

    const addSystemMessage = (content) => {
        addMessage(MESSAGE_ROLES.SYSTEM, content);
    };

    return {
        messages,
        isLoading,
        sendMessage,
        addSystemMessage,
        messagesEndRef
    };
};