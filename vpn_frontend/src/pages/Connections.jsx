import { useState, useEffect } from 'react';
import { Users, Search, MoreVertical, XCircle, Eye, Usb, Bluetooth, Wifi, Shield } from 'lucide-react';

const Connections = () => {
    const [connections, setConnections] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('access_token');
        fetch(`${import.meta.env.VITE_API_URL}/connections`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })
            .then(res => {
                if (!res.ok) throw new Error('Unauthorized');
                return res.json();
            })
            .then(data => {
                setConnections(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch connections", err);
                setLoading(false);
            });
    }, []);

    const getTypeIcon = (type) => {
        switch (type?.toUpperCase()) {
            case 'USB': return <Usb size={18} className="text-cyber-accent" />;
            case 'BLUETOOTH': return <Bluetooth size={18} className="text-cyber-neon" />;
            case 'WIFI': return <Wifi size={18} className="text-cyber-warning" />;
            case 'VPN':
            default: return <Shield size={18} className="text-cyber-danger" />;
        }
    };

    return (
        <div className="animate-fade-in space-y-6">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-white heading-glitch flex items-center gap-3">
                        <Users size={28} className="text-cyber-accent" /> Active Tunnel Links
                    </h1>
                    <p className="text-cyber-muted mt-1">Monitor individually provisioned secure connections in real-time.</p>
                </div>
            </div>

            <div className="glass-panel p-6">
                <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                    <div className="relative w-full md:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-cyber-muted" size={16} />
                        <input
                            type="text"
                            placeholder="Filter node or IP..."
                            className="w-full bg-cyber-background border border-cyber-accent/30 text-sm rounded-lg py-2 pl-9 pr-4 focus:outline-none focus:border-cyber-accent"
                        />
                    </div>
                    <button className="btn-primary flex items-center gap-2 text-sm bg-cyber-danger/10 text-cyber-danger border-cyber-danger hover:bg-cyber-danger hover:text-white">
                        <XCircle size={16} /> Terminate All
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left bg-cyber-surface/30 rounded-lg overflow-hidden">
                        <thead className="bg-cyber-surface/80 border-b border-cyber-accent/20">
                            <tr>
                                <th className="p-4 text-xs tracking-wider text-cyber-muted font-semibold uppercase">Type</th>
                                <th className="p-4 text-xs tracking-wider text-cyber-muted font-semibold uppercase">Operator ID</th>
                                <th className="p-4 text-xs tracking-wider text-cyber-muted font-semibold uppercase">Hostname</th>
                                <th className="p-4 text-xs tracking-wider text-cyber-muted font-semibold uppercase">V-IP Addr</th>
                                <th className="p-4 text-xs tracking-wider text-cyber-muted font-semibold uppercase">Connected</th>
                                <th className="p-4 text-xs tracking-wider text-cyber-muted font-semibold uppercase">Ingress</th>
                                <th className="p-4 text-xs tracking-wider text-cyber-muted font-semibold uppercase">State</th>
                                <th className="p-4 text-xs tracking-wider text-cyber-muted font-semibold uppercase text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-cyber-accent/10">
                            {loading ? (
                                <tr>
                                    <td colSpan="8" className="p-8 text-center text-cyber-muted animate-pulse">Establishing secure link...</td>
                                </tr>
                            ) : connections.length === 0 ? (
                                <tr>
                                    <td colSpan="8" className="p-8 text-center text-cyber-muted">No active connections detected.</td>
                                </tr>
                            ) : connections.map((conn, idx) => (
                                <tr key={conn.id || idx} className="hover:bg-cyber-accent/5 transition-colors group">
                                    <td className="p-4 text-sm flex items-center gap-2">
                                        {getTypeIcon(conn.connection_type)}
                                        <span className="text-white text-xs">{conn.connection_type || 'VPN'}</span>
                                    </td>
                                    <td className="p-4 text-sm font-mono text-cyber-accent">USR-{conn.user_id}</td>
                                    <td className="p-4 text-sm text-white">{conn.device_name}</td>
                                    <td className="p-4 text-sm font-mono text-cyber-muted">{conn.ip_address}</td>
                                    <td className="p-4 text-sm text-cyber-muted">{new Date(conn.connection_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
                                    <td className="p-4 text-sm text-cyber-muted">{conn.bandwidth_usage ? conn.bandwidth_usage.toFixed(1) : 0} MB</td>
                                    <td className="p-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium uppercase tracking-wider ${conn.status === 'connected' ? 'bg-cyber-neon/10 text-cyber-neon' : 'bg-cyber-warning/10 text-cyber-warning'
                                            }`}>
                                            {conn.status}
                                        </span>
                                    </td>
                                    <td className="p-4 flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="text-cyber-accent hover:text-white transition-colors" title="Inspect Flow">
                                            <Eye size={18} />
                                        </button>
                                        <button className="text-cyber-danger hover:text-white transition-colors" title="Kill Switch">
                                            <XCircle size={18} />
                                        </button>
                                        <button className="text-cyber-muted hover:text-white transition-colors">
                                            <MoreVertical size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Connections;
