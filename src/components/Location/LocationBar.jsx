import React from 'react';
import { MapPin } from 'lucide-react';

export const LocationBar = ({ location, onChangeLocation }) => {
    if (!location) return null;

    return (
        <div className="bg-zinc-900/50 px-6 py-3 flex justify-between items-center border-b border-zinc-800/50">
            <div className="flex items-center gap-2 text-emerald-400">
                <MapPin className="w-4 h-4" />
                <span className="font-medium text-sm">{location}</span>
            </div>
            <button
                onClick={onChangeLocation}
                className="text-xs text-zinc-400 hover:text-emerald-400 transition-colors font-medium"
            >
                Change Location
            </button>
        </div>
    );
};