import { Settings as SettingsIcon, Shield, Server, Bell, Save } from 'lucide-react';

const Settings = () => {
    return (
        <div className="animate-fade-in space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-white heading-glitch flex items-center gap-3">
                    <SettingsIcon size={28} className="text-cyber-accent" /> Platform Configurations
                </h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">

                    <div className="glass-panel p-6">
                        <h3 className="text-xl font-bold text-white mb-6 border-b border-cyber-accent/20 pb-4 flex items-center gap-2">
                            <Shield className="text-cyber-neon" /> Default Security Posture
                        </h3>
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-cyber-muted">Global Encryption Standard</label>
                                    <select className="input-field">
                                        <option>AES-256-GCM (Recommended)</option>
                                        <option>ChaCha20-Poly1305</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-cyber-muted">Session Timeout (Minutes)</label>
                                    <input type="number" defaultValue={60} className="input-field" />
                                </div>
                            </div>
                            <label className="flex items-center gap-3 cursor-pointer group pt-4">
                                <input type="checkbox" defaultChecked className="form-checkbox bg-cyber-surface text-cyber-accent border-cyber-accent/50 rounded p-2" />
                                <span className="text-cyber-muted group-hover:text-white transition-colors">Auto-block IPs with &gt; 5 failed login attempts</span>
                            </label>
                        </div>
                    </div>

                    <div className="glass-panel p-6">
                        <h3 className="text-xl font-bold text-white mb-6 border-b border-cyber-accent/20 pb-4 flex items-center gap-2">
                            <Server className="text-cyber-accent" /> Network & Routing
                        </h3>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-cyber-muted">Default VPN Protocol</label>
                                <select className="input-field">
                                    <option>WireGuard Kernel Module</option>
                                    <option>OpenVPN User-Space</option>
                                </select>
                            </div>
                            <div className="space-y-2 pt-2">
                                <label className="text-sm font-medium text-cyber-muted">Custom DNS Servers</label>
                                <input type="text" defaultValue="1.1.1.1, 1.0.0.1" className="input-field font-mono" />
                            </div>
                        </div>
                    </div>

                </div>

                <div className="space-y-6">
                    <div className="glass-panel p-6">
                        <h3 className="text-xl font-bold text-white mb-6 border-b border-cyber-accent/20 pb-4 flex items-center gap-2">
                            <Bell className="text-cyber-warning" /> Alerting
                        </h3>
                        <div className="space-y-4">
                            <label className="flex items-center gap-3 cursor-pointer group">
                                <input type="checkbox" defaultChecked className="form-checkbox text-cyber-accent bg-cyber-surface rounded border-none" />
                                <span className="text-cyber-muted text-sm">Critical Security Breaches</span>
                            </label>
                            <label className="flex items-center gap-3 cursor-pointer group">
                                <input type="checkbox" defaultChecked className="form-checkbox text-cyber-accent bg-cyber-surface rounded" />
                                <span className="text-cyber-muted text-sm">Node Provisioning Status</span>
                            </label>
                            <label className="flex items-center gap-3 cursor-pointer group">
                                <input type="checkbox" className="form-checkbox text-cyber-accent bg-cyber-surface rounded" />
                                <span className="text-cyber-muted text-sm">Daily Threat Reports</span>
                            </label>
                        </div>
                    </div>

                    <button className="w-full btn-success flex items-center justify-center gap-2 py-4 text-lg">
                        <Save size={20} /> Commit Changes
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Settings;
