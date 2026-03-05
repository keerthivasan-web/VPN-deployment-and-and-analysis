import { FileText, Search, Download } from 'lucide-react';

const Logs = () => {
    const logs = [
        { time: '2026-03-05T08:14:22', level: 'INFO', source: 'AuthService', msg: 'Admin login successful from 192.168.1.5' },
        { time: '2026-03-05T08:12:10', level: 'WARN', source: 'VPN-Daemon', msg: 'Client reconnect timeout (ID: usr_44b)' },
        { time: '2026-03-05T08:05:00', level: 'ERROR', source: 'Firewall', msg: 'Blocked unauthorized SSH attempt from 45.2.1.9' },
        { time: '2026-03-05T07:50:33', level: 'INFO', source: 'DeployEngine', msg: 'Node eu-central-1 provisioned in 2.4s' },
    ];

    return (
        <div className="animate-fade-in space-y-6">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-white heading-glitch flex items-center gap-3">
                        <FileText size={28} className="text-cyber-accent" /> System Audit Logs
                    </h1>
                </div>
                <div className="flex gap-4">
                    <button className="btn-primary flex items-center gap-2"><Download size={18} /> Export CSV</button>
                </div>
            </div>

            <div className="glass-panel p-6">
                <div className="flex flex-col md:flex-row gap-4 mb-6">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-cyber-muted" size={16} />
                        <input type="text" placeholder="Grep logs..." className="input-field pl-9 font-mono" />
                    </div>
                    <select className="input-field md:w-48 font-mono">
                        <option>Level: ALL</option>
                        <option>Level: ERROR</option>
                        <option>Level: WARN</option>
                        <option>Level: INFO</option>
                    </select>
                </div>

                <div className="bg-[#050508] border border-cyber-accent/20 rounded-lg p-1 overflow-x-auto">
                    <table className="w-full text-left font-mono text-sm">
                        <tbody>
                            {logs.map((log, i) => (
                                <tr key={i} className="hover:bg-cyber-surface/30 border-b border-cyber-accent/5 last:border-0">
                                    <td className="p-3 text-cyber-muted whitespace-nowrap">{log.time}</td>
                                    <td className="p-3 whitespace-nowrap">
                                        <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase ${log.level === 'ERROR' ? 'bg-cyber-danger/20 text-cyber-danger' :
                                                log.level === 'WARN' ? 'bg-cyber-warning/20 text-cyber-warning' :
                                                    'bg-cyber-neon/20 text-cyber-neon'
                                            }`}>{log.level}</span>
                                    </td>
                                    <td className="p-3 text-cyber-accent whitespace-nowrap">[{log.source}]</td>
                                    <td className="p-3 text-white w-full">{log.msg}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Logs;
