import { useState, useRef, useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import { Bell, Search, User, ShieldAlert, FileText, Server } from 'lucide-react';

const searchIndex = [
    { title: '192.168.1.10 (Device-0)', type: 'Connection', icon: Server, path: '/connections' },
    { title: '192.168.1.11 (Device-1)', type: 'Connection', icon: Server, path: '/connections' },
    { title: 'Admin login 192.168.1.5', type: 'Log', icon: FileText, path: '/logs' },
    { title: 'Blocked SSH 45.2.1.9', type: 'Log', icon: FileText, path: '/logs' },
    { title: 'Brute Force Attempt 192.168.1.55', type: 'Alert', icon: ShieldAlert, path: '/alerts' },
    { title: 'DDoS Mitigation Engaged', type: 'Alert', icon: ShieldAlert, path: '/alerts' },
    { title: 'Protocol: AES-256-GCM', type: 'Settings', icon: Search, path: '/settings' },
];

const Layout = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isNotifOpen, setIsNotifOpen] = useState(false);

    const searchRef = useRef(null);
    const notifRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setIsSearchOpen(false);
            }
            if (notifRef.current && !notifRef.current.contains(event.target)) {
                setIsNotifOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const filteredResults = searchIndex.filter(item =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.type.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleResultClick = (path) => {
        setIsSearchOpen(false);
        setSearchQuery('');
        navigate(path);
    };

    return (
        <div className="min-h-screen bg-cyber-background text-cyber-text flex flex-row w-full overflow-hidden">
            <Sidebar />

            <div className="flex-1 flex flex-col h-screen overflow-hidden overflow-y-auto w-full">
                {/* Top Navbar */}
                <header className="h-20 glass-panel rounded-none border-t-0 border-x-0 border-b flex items-center justify-between px-8 z-10 hidden md:flex">
                    <div className="relative w-96 z-50" ref={searchRef}>
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-cyber-muted" size={18} />
                        <input
                            type="text"
                            placeholder="Search IP, connection, or log..."
                            value={searchQuery}
                            onChange={(e) => {
                                setSearchQuery(e.target.value);
                                setIsSearchOpen(true);
                            }}
                            onFocus={() => setIsSearchOpen(true)}
                            className="w-full bg-cyber-surface/50 border border-cyber-accent/20 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:border-cyber-accent focus:shadow-[0_0_10px_rgba(0,191,255,0.2)] text-white"
                        />

                        {/* Search Dropdown */}
                        {isSearchOpen && searchQuery.length > 0 && (
                            <div className="absolute top-full left-0 w-full mt-2 bg-cyber-surface/95 backdrop-blur-md border border-cyber-accent/30 rounded-lg shadow-xl overflow-hidden z-[100] animate-fade-in origin-top">
                                {filteredResults.length > 0 ? (
                                    <ul className="max-h-64 overflow-y-auto py-2">
                                        {filteredResults.map((result, idx) => (
                                            <li
                                                key={idx}
                                                onClick={() => handleResultClick(result.path)}
                                                className="px-4 py-3 hover:bg-cyber-accent/10 cursor-pointer transition-colors flex items-center gap-3 border-b border-cyber-accent/10 last:border-0"
                                            >
                                                <result.icon size={16} className="text-cyber-neon" />
                                                <div className="flex flex-col">
                                                    <span className="text-sm text-white font-medium">{result.title}</span>
                                                    <span className="text-xs text-cyber-muted font-mono uppercase tracking-wider">{result.type}</span>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <div className="p-4 text-center text-cyber-muted text-sm">
                                        No assets found for "{searchQuery}"
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    <div className="flex items-center gap-6">
                        {/* Notifications Dropdown */}
                        <div className="relative z-50 cursor-pointer" ref={notifRef}>
                            <div
                                className="relative hover:text-cyber-neon transition-colors p-2"
                                onClick={() => setIsNotifOpen(!isNotifOpen)}
                            >
                                <Bell size={22} className={isNotifOpen ? "text-cyber-neon" : ""} />
                                <span className="absolute top-1 right-1 bg-cyber-danger text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center animate-pulse border border-cyber-danger font-bold shadow-[0_0_8px_rgba(255,0,60,0.8)]">3</span>
                            </div>

                            {isNotifOpen && (
                                <div className="absolute top-full right-0 w-80 mt-2 bg-cyber-surface/95 backdrop-blur-md border border-cyber-accent/30 rounded-xl shadow-2xl overflow-hidden z-[100] animate-fade-in origin-top-right">
                                    <div className="flex items-center justify-between px-4 py-3 border-b border-cyber-accent/20 bg-cyber-background/50">
                                        <h3 className="font-bold text-white flex items-center gap-2">
                                            <Bell size={16} className="text-cyber-accent" /> Active Alerts
                                        </h3>
                                        <span className="text-xs text-cyber-neon bg-cyber-neon/10 px-2 py-1 rounded-full border border-cyber-neon/30">3 New</span>
                                    </div>
                                    <div className="max-h-80 overflow-y-auto">
                                        {[
                                            { title: 'Brute Force Attempt', time: '10m ago', type: 'critical' },
                                            { title: 'Node Tokyo offline', time: '1h ago', type: 'warning' },
                                            { title: 'Admin login success', time: '2h ago', type: 'info' }
                                        ].map((notif, i) => (
                                            <div key={i} className="flex gap-4 p-4 border-b border-cyber-accent/10 hover:bg-cyber-accent/5 transition-colors group">
                                                <div className={`mt-1 flex-shrink-0 w-2 h-2 rounded-full shadow-[0_0_5px_currentColor] ${notif.type === 'critical' ? 'text-cyber-danger bg-cyber-danger' :
                                                        notif.type === 'warning' ? 'text-cyber-warning bg-cyber-warning' :
                                                            'text-cyber-neon bg-cyber-neon'
                                                    }`}></div>
                                                <div>
                                                    <p className="text-sm font-semibold text-white group-hover:text-cyber-accent transition-colors">{notif.title}</p>
                                                    <p className="text-xs text-cyber-muted mt-1 font-mono">{notif.time}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div
                                        className="p-3 text-center text-xs text-cyber-muted hover:text-white hover:bg-cyber-accent/10 transition-colors border-t border-cyber-accent/20 font-medium"
                                        onClick={() => {
                                            setIsNotifOpen(false);
                                            navigate('/alerts');
                                        }}
                                    >
                                        View All Incidents →
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="flex items-center gap-3 border-l border-cyber-accent/20 pl-6 cursor-pointer group">
                            <div className="w-10 h-10 rounded-full bg-cyber-accent/20 border border-cyber-accent/50 flex items-center justify-center group-hover:shadow-[0_0_10px_rgba(0,191,255,0.4)] transition-all">
                                <User size={20} className="text-cyber-accent" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm font-semibold text-white">Admin User</span>
                                <span className="text-xs text-cyber-neon">System Analyst</span>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Main Content Area */}
                <main className="flex-1 overflow-y-auto p-4 md:p-8 relative">
                    <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyber-accent/5 via-cyber-background to-cyber-background z-0 pointer-events-none"></div>

                    {/* Outlet renders the matched child route */}
                    <div className="relative z-10 w-full max-w-7xl mx-auto">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Layout;
