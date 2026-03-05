import { useState } from 'react';
import { Server, Settings, Zap, Download, Terminal, CheckCircle2 } from 'lucide-react';

const Deployment = () => {
    const [isDeploying, setIsDeploying] = useState(false);
    const [isDeployed, setIsDeployed] = useState(false);

    const handleDeploy = (e) => {
        e.preventDefault();
        setIsDeploying(true);
        setTimeout(() => {
            setIsDeploying(false);
            setIsDeployed(true);
        }, 2500);
    };

    return (
        <div className="animate-fade-in space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white heading-glitch">Server Deployment Engine</h1>
                <p className="text-cyber-muted mt-1">Provision and configure secure tunnel endpoints.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Configuration Form */}
                <div className="lg:col-span-2 glass-panel p-8">
                    <form onSubmit={handleDeploy} className="space-y-6">
                        <h3 className="text-xl font-semibold mb-6 flex items-center gap-2 text-white border-b border-cyber-accent/20 pb-4">
                            <Settings className="text-cyber-accent" /> Node Parameters
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm text-cyber-muted font-medium">Deployment Region</label>
                                <select className="input-field">
                                    <option>us-east-1 (N. Virginia)</option>
                                    <option>eu-central-1 (Frankfurt)</option>
                                    <option>ap-northeast-1 (Tokyo)</option>
                                    <option>ap-southeast-1 (Singapore)</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm text-cyber-muted font-medium">Tunneling Protocol</label>
                                <select className="input-field">
                                    <option>WireGuard (Recommended)</option>
                                    <option>OpenVPN (TCP)</option>
                                    <option>OpenVPN (UDP)</option>
                                    <option>IPSec / IKEv2</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm text-cyber-muted font-medium">Cryptographic Cipher</label>
                                <select className="input-field">
                                    <option>ChaCha20-Poly1305</option>
                                    <option>AES-256-GCM</option>
                                    <option>AES-128-GCM</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm text-cyber-muted font-medium">Listening Port</label>
                                <input type="number" defaultValue="51820" className="input-field font-mono" />
                            </div>

                            <div className="space-y-2 md:col-span-2">
                                <label className="text-sm text-cyber-muted font-medium flex items-center gap-2">
                                    <input type="checkbox" defaultChecked className="form-checkbox text-cyber-accent bg-cyber-surface border-cyber-accent/50 rounded" />
                                    Enable Strict Firewall Rules (Drop unauthorized ICMP & SSH)
                                </label>
                                <label className="text-sm text-cyber-muted font-medium flex items-center gap-2">
                                    <input type="checkbox" defaultChecked className="form-checkbox text-cyber-accent bg-cyber-surface border-cyber-accent/50 rounded" />
                                    Enable DNS Leak Protection
                                </label>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-cyber-accent/20 flex gap-4">
                            <button
                                type="submit"
                                disabled={isDeploying || isDeployed}
                                className={`flex-1 py-3 px-6 rounded font-bold text-lg flex items-center justify-center gap-2 transition-all ${isDeployed ? 'bg-cyber-surface text-cyber-muted cursor-not-allowed border border-cyber-surface' :
                                        isDeploying ? 'bg-cyber-accent/30 text-white animate-pulse border border-cyber-accent/50' :
                                            'btn-success text-black'
                                    }`}
                            >
                                {isDeployed ? 'Node Provisioned' : isDeploying ? 'Executing Deployment Sequence...' : 'Initialize Deployment'}
                                {isDeploying && <Zap className="animate-spin" />}
                            </button>
                        </div>
                    </form>
                </div>

                {/* Terminal / Status View */}
                <div className="glass-panel p-6 flex flex-col bg-[#050508] border-cyber-muted/20">
                    <h3 className="text-md font-semibold mb-4 flex items-center gap-2 text-cyber-muted border-b border-cyber-muted/10 pb-2">
                        <Terminal size={16} /> stdout terminal
                    </h3>

                    <div className="flex-1 font-mono text-xs text-cyber-muted overflow-y-auto space-y-2">
                        <p>[SYS] Awaiting deployment instructions...</p>
                        {isDeploying && (
                            <>
                                <p className="text-cyber-accent animate-pulse-slow">&gt; Allocating resources in eu-central-1...</p>
                                <p className="text-cyber-accent animate-pulse-slow delay-100">&gt; Generating cryptographic keypairs...</p>
                                <p className="text-cyber-accent animate-pulse-slow delay-200">&gt; Binding WireGuard to port 51820...</p>
                                <p className="text-cyber-accent animate-pulse-slow delay-300">&gt; Applying iptables MASQUERADE rules...</p>
                            </>
                        )}
                        {isDeployed && (
                            <>
                                <p className="text-cyber-neon">&gt; Keys generated successfully (Public: +aBc9...)</p>
                                <p className="text-cyber-neon">&gt; Interface wg0 is UP</p>
                                <p className="text-cyber-neon">&gt; Deployment sequence completed in 2.4s.</p>
                            </>
                        )}
                    </div>

                    {isDeployed && (
                        <div className="mt-6 pt-6 border-t border-cyber-muted/20 space-y-4 animate-fade-in">
                            <div className="flex items-center gap-2 text-cyber-neon bg-cyber-neon/10 px-4 py-2 rounded">
                                <CheckCircle2 size={18} /> <span className="text-sm font-bold">Node Healthy</span>
                            </div>
                            <button className="w-full btn-primary flex justify-center items-center gap-2 py-2">
                                <Download size={18} /> Generate client.ovpn
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Deployment;
