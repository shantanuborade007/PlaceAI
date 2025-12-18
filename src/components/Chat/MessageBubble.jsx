import React from 'react';
import ReactMarkdown from 'react-markdown';
import { MapPin } from 'lucide-react';
import { MESSAGE_ROLES } from '../../utils/constants';

export const MessageBubble = ({ message, location }) => {
    const getMessageStyles = () => {
        switch (message.role) {
            case MESSAGE_ROLES.USER:
                return {
                    container: 'justify-end',
                    bubble: 'bg-gradient-to-br from-emerald-600 to-emerald-700 text-white shadow-xl shadow-emerald-900/30',
                    timestamp: 'text-emerald-100'
                };
            case MESSAGE_ROLES.SYSTEM:
                return {
                    container: 'justify-start',
                    bubble: 'bg-gradient-to-br from-zinc-800 to-zinc-900 text-zinc-100 shadow-xl shadow-black/30 border border-emerald-500/20',
                    timestamp: 'text-zinc-400',
                    badge: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
                    showLocation: true
                };
            case MESSAGE_ROLES.ERROR:
                return {
                    container: 'justify-start',
                    bubble: 'bg-gradient-to-br from-red-950 to-red-900 text-red-100 shadow-xl shadow-black/30 border border-red-500/30',
                    timestamp: 'text-red-300',
                    badge: 'bg-red-500/20 text-red-400 border-red-500/30'
                };
            default:
                return {
                    container: 'justify-start',
                    bubble: 'bg-gradient-to-br from-zinc-800 to-zinc-900 text-zinc-100 shadow-xl shadow-black/30 border border-zinc-700',
                    timestamp: 'text-zinc-400'
                };
        }
    };

    const styles = getMessageStyles();

    return (
        <div className={`flex ${styles.container} animate-fade-in`}>
            <div className={`max-w-[85%] rounded-2xl overflow-hidden ${styles.bubble}`}>
                {/* Location Badge - Only for AI responses */}
                {styles.showLocation && location && (
                    <div className="px-5 pt-4 pb-2">
                        <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border ${styles.badge}`}>
                            <MapPin className="w-3.5 h-3.5" />
                            <span>Context: {location}</span>
                        </div>
                    </div>
                )}

                {/* Content */}
                <div className="px-5 py-4">
                    {message.role === MESSAGE_ROLES.USER ? (
                        // User messages: simple text
                        <p className="text-sm leading-relaxed whitespace-pre-wrap">
                            {message.content}
                        </p>
                    ) : (
                        // AI responses: rich markdown with typography - DARK THEME
                        <article className="prose prose-invert prose-sm max-w-none">
                            <ReactMarkdown
                                components={{
                                    // Headings with proper hierarchy - DARK THEME
                                    h1: (props) => (
                                        <h1 className="text-2xl font-bold mb-4 mt-6 first:mt-0 text-zinc-50 leading-tight" {...props} />
                                    ),
                                    h2: (props) => (
                                        <h2 className="text-xl font-bold mb-3 mt-5 first:mt-0 text-zinc-100 leading-snug" {...props} />
                                    ),
                                    h3: (props) => (
                                        <h3 className="text-lg font-semibold mb-2 mt-4 first:mt-0 text-zinc-200 leading-snug" {...props} />
                                    ),

                                    // Paragraphs with nice spacing - DARK THEME
                                    p: (props) => (
                                        <p className="mb-4 last:mb-0 text-zinc-300 leading-relaxed" {...props} />
                                    ),

                                    // Lists with proper indentation - DARK THEME
                                    ul: (props) => (
                                        <ul className="mb-4 ml-5 space-y-2 list-disc marker:text-emerald-400" {...props} />
                                    ),
                                    ol: (props) => (
                                        <ol className="mb-4 ml-5 space-y-2 list-decimal marker:text-emerald-400 marker:font-semibold" {...props} />
                                    ),
                                    li: (props) => (
                                        <li className="text-zinc-300 leading-relaxed pl-1" {...props} />
                                    ),

                                    // Code blocks - DARK THEME
                                    code: ({inline, ...props}) =>
                                        inline ? (
                                            <code className="bg-zinc-950/60 text-emerald-400 px-1.5 py-0.5 rounded text-xs font-mono border border-emerald-500/20" {...props} />
                                        ) : (
                                            <code className="block bg-black/40 text-zinc-100 p-4 rounded-lg my-4 text-sm font-mono overflow-x-auto leading-relaxed border border-zinc-700/50" {...props} />
                                        ),

                                    // Horizontal rule - subtle divider - DARK THEME
                                    hr: () => (
                                        <hr className="my-6 border-0 h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
                                    ),

                                    // Bold and italic - DARK THEME
                                    strong: (props) => (
                                        <strong className="font-bold text-zinc-50" {...props} />
                                    ),
                                    em: (props) => (
                                        <em className="italic text-zinc-300" {...props} />
                                    ),

                                    // Links - DARK THEME
                                    a: (props) => (
                                        <a className="text-emerald-400 hover:text-emerald-300 underline decoration-emerald-500/30 hover:decoration-emerald-400/50 transition-colors font-medium"
                                           target="_blank"
                                           rel="noopener noreferrer"
                                           {...props}
                                        />
                                    ),

                                    // Blockquotes - DARK THEME
                                    blockquote: (props) => (
                                        <blockquote className="border-l-4 border-emerald-500/50 pl-4 my-4 italic text-zinc-400 bg-zinc-950/40 py-2 rounded-r" {...props} />
                                    ),
                                }}
                            >
                                {message.content}
                            </ReactMarkdown>
                        </article>
                    )}
                </div>

                {/* Timestamp */}
                <div className="px-5 pb-3">
                    <p className={`text-xs ${styles.timestamp}`}>
                        {message.timestamp.toLocaleTimeString()}
                    </p>
                </div>
            </div>
        </div>
    );
};