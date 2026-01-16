import React from 'react';
import { Heart } from 'lucide-react';

const Navbar = ({ onLogoClick, isAdmin, onAdminClick, labels }) => {
    const navLabels = labels || {
        vault: "Neo Vault",
        dash: "Dashboard",
        about: "About Neo",
        adminActive: "Admin Active"
    };

    return (
        <nav className="w-full py-6 flex justify-between items-center z-50 relative">
            <div
                onClick={onLogoClick}
                className="text-2xl font-serif font-bold text-neo-red tracking-wider cursor-pointer select-none flex items-center gap-2 group"
            >
                NEO.
                {isAdmin && <span className="text-[10px] bg-neo-red text-neo-cream px-2 py-0.5 rounded-full uppercase font-sans tracking-tighter">Admin</span>}
            </div>

            <div className="flex items-center gap-6">
                <button
                    onClick={onLogoClick}
                    className={`flex items-center gap-2 px-6 py-2 rounded-full text-xs uppercase tracking-widest hover:scale-105 transition-transform ${isAdmin ? 'bg-neo-red text-neo-cream' : 'bg-neo-black text-neo-cream'}`}
                >
                    <Heart size={14} className={isAdmin ? 'fill-neo-cream' : ''} />
                    <span>{isAdmin ? (navLabels.adminActive || 'Admin Active') : navLabels.vault}</span>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
