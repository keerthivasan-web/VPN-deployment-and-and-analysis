import { useEffect, useState } from 'react';
import { Users, Server, AlertTriangle, ShieldCheck, Activity, MapPin } from 'lucide-react';
import {
    Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler, BarElement
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler, BarElement);

const Dashboard = () => {
    const [stats, setStats] = useState({
        active_users: 142,
        total_connections: 350,
        failed_logins: 12,
        suspicious_alerts: 5,
        cpu_usage: 45.2,
        encryption_protocol: 'AES-256-GCM'
    });

    const trafficData = {
        labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'],
        datasets: [
            {
                fill: true,
                label: 'Encrypted Traffic (TB)',
                data: [12, 19, 15, 25, 22, 30, 28],
                borderColor: '#00ff41',
                backgroundColor: 'rgba(0, 255, 65, 0.1)',
                tension: 0.4,
            },
            {
                fill: true,
                label: 'Unencrypted Traffic (GB)',
                data: [2, 3, 2, 5, 4, 2, 3],
                borderColor: '#ff003c',
                backgroundColor: 'rgba(255, 0, 60, 0.1)',
                tension: 0.4,
            }
        ],
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { color: '#e0e0e0' } } },
        scales: {
            y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#808080' } },
            x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#808080' } },
        }
    };

    const widgets = [
        { title: 'Active Node Connections', value: stats.active_users, icon: Users, color: 'text-cyber-accent', bg: 'bg-cyber-accent/10' },
        { title: 'Total Handshakes', value: stats.total_connections, icon: Server, color: 'text-white', bg: 'bg-cyber-surface' },
        { title: 'Failed Authorizations', value: stats.failed_logins, icon: AlertTriangle, color: 'text-cyber-warning', bg: 'bg-cyber-warning/10' },
        { title: 'Zero-Day Threats', value: stats.suspicious_alerts, icon: ShieldCheck, color: 'text-cyber-danger', bg: 'bg-cyber-danger/10' },
    ];

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-end mb-8 relative">
                <div className="absolute -left-10 top-0 w-32 h-32 bg-cyber-accent/20 rounded-full blur-[50px] -z-10 animate-pulse-slow"></div>
                <div>
                    <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">System <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-accent to-cyber-neon">Overview</span></h1>
                    <p className="text-cyber-muted text-lg">Real-time metrics and network topology status.</p>
                </div>
                <div className="flex items-center gap-4 text-sm bg-cyber-surface/80 backdrop-blur-md px-5 py-3 rounded-xl border border-cyber-accent/30 shadow-[0_0_20px_rgba(0,191,255,0.1)] hover:border-cyber-accent/60 transition-colors">
                    <span className="flex items-center gap-2 text-cyber-muted"><Activity size={18} className="text-cyber-neon animate-pulse" /> Protocol: <span className="text-white font-mono tracking-wider">{stats.encryption_protocol}</span></span>
                    <div className="w-px h-5 bg-cyber-accent/30"></div>
                    <span className="flex items-center gap-2 text-cyber-muted"><CpuIcon size={18} className="text-cyber-warning animate-pulse" /> Core Load: <span className="text-white font-mono tracking-wider">{stats.cpu_usage}%</span></span>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {widgets.map((widget, i) => (
                    <div key={i} className="group relative glass-card p-6 flex flex-col justify-between overflow-hidden hover:-translate-y-1 transition-transform duration-300">
                        {/* Glow effect on hover */}
                        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-white/5 blur-2xl group-hover:bg-cyber-accent/10 transition-colors duration-500"></div>

                        <div className="flex justify-between items-start mb-4 relative z-10">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center border border-white/5 shadow-lg ${widget.bg}`}>
                                <widget.icon className={widget.color} size={24} />
                            </div>
                            <span className="text-cyber-muted/50 font-mono text-xs">#{i + 1}</span>
                        </div>
                        <div className="relative z-10">
                            <h3 className="text-4xl font-bold font-mono text-white mb-1 tracking-tight">{widget.value}</h3>
                            <p className="text-cyber-muted text-sm font-medium">{widget.title}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Chart */}
                <div className="lg:col-span-2 relative group min-h-[400px]">
                    <div className="absolute inset-0 bg-gradient-to-r from-cyber-accent/20 via-transparent to-cyber-neon/20 rounded-xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-700"></div>
                    <div className="relative h-full glass-panel p-6 flex flex-col border border-cyber-accent/30 shadow-[inset_0_0_30px_rgba(0,191,255,0.02)] border-t-cyber-accent/50 border-t-2">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-white flex items-center gap-3">
                                <Activity className="text-cyber-neon drop-shadow-[0_0_8px_rgba(0,255,65,0.8)]" /> Network Throughput Analysis
                            </h3>
                            <div className="px-3 py-1 rounded-full bg-cyber-neon/10 border border-cyber-neon/30 text-cyber-neon text-xs font-mono font-bold animate-pulse">
                                LIVE
                            </div>
                        </div>
                        <div className="h-[300px] w-full flex-1">
                            <Line options={chartOptions} data={trafficData} />
                        </div>
                    </div>
                </div>

                {/* Side Panel */}
                <div className="glass-panel p-6 flex flex-col gap-6 relative overflow-hidden group">
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-cyber-accent/10 rounded-full blur-[40px] group-hover:bg-cyber-neon/10 transition-colors duration-1000"></div>
                    <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-3 relative z-10">
                        <MapPin className="text-cyber-accent drop-shadow-[0_0_8px_rgba(0,191,255,0.8)]" /> Geolocation Hotspots
                    </h3>

                    <div className="space-y-4 flex-1">
                        {[
                            { loc: 'Frankfurt, DE', users: 45, ping: '12ms', status: 'optimal' },
                            { loc: 'New York, US', users: 38, ping: '24ms', status: 'optimal' },
                            { loc: 'Tokyo, JP', users: 32, ping: '85ms', status: 'warning' },
                            { loc: 'Singapore, SG', users: 27, ping: '110ms', status: 'degraded' }
                        ].map((node, i) => (
                            <div key={i} className="relative z-10 bg-cyber-surface/60 backdrop-blur-sm rounded-lg p-4 border border-white/5 hover:border-cyber-accent/30 flex items-center justify-between group-hover:-translate-y-[2px] transition-all cursor-pointer shadow-lg">
                                <div className="absolute inset-0 bg-gradient-to-r from-cyber-accent/5 to-transparent opacity-0 hover:opacity-100 transition-opacity rounded-lg"></div>
                                <div className="relative">
                                    <p className="text-sm font-bold text-white mb-1">{node.loc}</p>
                                    <p className="text-xs text-cyber-muted font-mono"><span className="text-cyber-accent">{node.users}</span> Nodes</p>
                                </div>
                                <div className="text-right relative">
                                    <p className="text-sm font-mono text-cyber-accent">{node.ping}</p>
                                    <span className={`text-[10px] uppercase tracking-wider px-2 py-1 rounded-full ${node.status === 'optimal' ? 'bg-cyber-neon/10 text-cyber-neon' :
                                        node.status === 'warning' ? 'bg-cyber-warning/10 text-cyber-warning' : 'bg-cyber-danger/10 text-cyber-danger'
                                        }`}>
                                        {node.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

const CpuIcon = ({ size, className }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="16" height="16" x="4" y="4" rx="2" /><rect width="6" height="6" x="9" y="9" rx="1" /><path d="M15 2v2" /><path d="M15 20v2" /><path d="M2 15h2" /><path d="M2 9h2" /><path d="M20 15h2" /><path d="M20 9h2" /><path d="M9 2v2" /><path d="M9 20v2" /></svg>;

export default Dashboard;
