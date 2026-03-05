import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Server, Users, Activity, ShieldAlert, Cpu, Settings, FileText, LogOut } from 'lucide-react';

const Sidebar = () => {
    const menuItems = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
        { name: 'VPN Deployment', icon: Server, path: '/deployment' },
        { name: 'Active Connections', icon: Users, path: '/connections' },
        { name: 'Traffic Analysis', icon: Activity, path: '/traffic' },
        { name: 'Security Alerts', icon: ShieldAlert, path: '/alerts' },
        { name: 'Performance', icon: Cpu, path: '/performance' },
        { name: 'Users', icon: Users, path: '/users' },
        { name: 'Logs', icon: FileText, path: '/logs' },
        { name: 'Settings', icon: Settings, path: '/settings' },
    ];

    return (
        <div className="w-64 h-full glass-panel flex flex-col rounded-none rounded-r-2xl border-l-0 z-50 relative bg-cyber-background">
            <div className="p-6 border-b border-cyber-accent/20">
                <h1 className="text-xl heading-glitch flex items-center gap-2">
                    <ShieldAlert className="text-cyber-neon" size={28} />
                    SmartVPN
                </h1>
            </div>

            <nav className="flex-1 overflow-y-auto py-6 flex flex-col gap-2 px-4">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 font-medium relative overflow-hidden group/nav ${isActive
                                ? 'bg-cyber-accent/10 text-cyber-neon border-l-4 border-cyber-neon shadow-[inset_0_0_20px_rgba(0,255,65,0.05)]'
                                : 'text-cyber-text hover:bg-cyber-surface hover:text-white hover:translate-x-1'
                            }`
                        }
                    >
                        {({ isActive }) => (
                            <>
                                {/* Glow effect on hover */}
                                <div className="absolute inset-0 bg-gradient-to-r from-cyber-accent/10 to-transparent opacity-0 group-hover/nav:opacity-100 transition-opacity -z-10"></div>
                                <item.icon size={20} className={`${isActive ? 'opacity-100 drop-shadow-[0_0_5px_rgba(0,255,65,0.8)]' : 'opacity-80 group-hover/nav:text-cyber-accent transition-colors'}`} />
                                {item.name}
                            </>
                        )}
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-cyber-accent/20">
                <NavLink to="/login" className="flex items-center gap-3 px-4 py-3 rounded-lg text-cyber-danger hover:bg-cyber-danger/10 transition-colors duration-300 w-full text-left">
                    <LogOut size={20} />
                    <span>Logout</span>
                </NavLink>
            </div>
        </div >
    );
};

export default Sidebar;
