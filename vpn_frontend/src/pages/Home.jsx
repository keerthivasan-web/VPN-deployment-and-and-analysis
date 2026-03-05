import { Shield, Server, Activity, ArrowRight, Lock, Eye, Zap, User } from 'lucide-react';

const Home = () => {
    return (
        <div className="min-h-screen bg-cyber-background text-cyber-text flex flex-col items-center">
            {/* Navbar */}
            <nav className="w-full glass-panel border-x-0 border-t-0 py-4 px-8 flex justify-between items-center fixed top-0 z-50 rounded-none bg-cyber-surface/60 backdrop-blur-md">
                <div className="flex items-center gap-2">
                    <Shield className="text-cyber-neon" size={28} />
                    <span className="text-xl font-bold heading-glitch">SmartVPN</span>
                </div>
                <div className="flex gap-6 items-center">
                    <a href="#features" className="hover:text-cyber-accent transition-colors">Features</a>
                    <a href="#about" className="hover:text-cyber-accent transition-colors">Architecture</a>
                    <a href="/login" className="btn-primary">Login</a>
                    <a href="/register" className="btn-success">Deploy Now</a>
                </div>
            </nav>

            {/* Hero Section */}
            <main className="w-full max-w-7xl px-8 flex flex-col items-center justify-center min-h-screen pt-20 text-center relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyber-accent/20 rounded-full blur-[100px] -z-10 animate-pulse-slow"></div>
                <div className="absolute top-[40%] left-[60%] -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyber-neon/10 rounded-full blur-[80px] -z-10 animate-pulse-slow delay-1000"></div>

                <h1 className="text-5xl md:text-7xl font-bold mb-6 font-mono tracking-tight animate-fade-in text-white leading-tight">
                    Secure VPN Deployment <br />
                    <span className="heading-glitch">& Real-Time Analysis</span>
                </h1>

                <p className="text-xl text-cyber-muted max-w-2xl mb-12 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                    An enterprise-grade platform for deploying encrypted network tunnels,
                    monitoring real-time traffic flow, and detecting security threats instantly.
                </p>

                <div className="flex flex-col sm:flex-row gap-6 animate-fade-in" style={{ animationDelay: '0.4s' }}>
                    <a href="/register" className="btn-success flex items-center justify-center gap-2 text-lg px-8 py-4">
                        Deploy VPN <Server size={20} />
                    </a>
                    <a href="/dashboard" className="btn-primary flex items-center justify-center gap-2 text-lg px-8 py-4">
                        View Dashboard <Activity size={20} />
                    </a>
                    <a href="#about" className="glass-card flex items-center justify-center gap-2 text-lg px-8 py-4 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] transition-all">
                        Learn Security <ArrowRight size={20} />
                    </a>
                </div>
            </main>

            {/* Features Section */}
            <section id="features" className="w-full max-w-7xl px-8 py-24 border-t border-cyber-accent/10">
                <h2 className="text-3xl font-bold mb-12 text-center text-white">Advanced Security Infrastructure</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="glass-card p-8 flex flex-col items-center text-center group">
                        <Lock className="text-cyber-neon w-16 h-16 mb-6 group-hover:scale-110 transition-transform duration-300" />
                        <h3 className="text-xl font-bold text-white mb-4">Milspec Encryption</h3>
                        <p className="text-cyber-muted">Utilizing AES-256-GCM and ChaCha20-Poly1305 for unbreakable data tunneling.</p>
                    </div>
                    <div className="glass-card p-8 flex flex-col items-center text-center group">
                        <Eye className="text-cyber-accent w-16 h-16 mb-6 group-hover:scale-110 transition-transform duration-300" />
                        <h3 className="text-xl font-bold text-white mb-4">Deep Packet Inspection</h3>
                        <p className="text-cyber-muted">Real-time analytical visibility into network flows without compromising standard privacy.</p>
                    </div>
                    <div className="glass-card p-8 flex flex-col items-center text-center group">
                        <Zap className="text-cyber-warning w-16 h-16 mb-6 group-hover:scale-110 transition-transform duration-300" />
                        <h3 className="text-xl font-bold text-white mb-4">Zero-Day Alerting</h3>
                        <p className="text-cyber-muted">Heuristic algorithms identify and mitigate port scanning and brute force attempts instantly.</p>
                    </div>
                </div>
            </section>

            {/* Architecture Section */}
            <section id="about" className="w-full bg-cyber-surface/30 py-24">
                <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center gap-12">
                    <div className="flex-1">
                        <h2 className="text-3xl font-bold mb-6 text-white">Encrypted Tunneling Architecture</h2>
                        <p className="text-cyber-muted mb-6">
                            SmartVPN creates a localized secure network layer allowing seamless site-to-site and remote access connectivity. Our underlying topology supports OpenVPN, WireGuard, and IPSec standards.
                        </p>
                        <ul className="space-y-4 text-cyber-text">
                            <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-cyber-neon shadow-[0_0_8px_#00ff41]"></span> Multi-factor JWT Authentication</li>
                            <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-cyber-accent shadow-[0_0_8px_#00bfff]"></span> Dynamic Port Allocation</li>
                            <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-cyber-danger shadow-[0_0_8px_#ff003c]"></span> DDOS Mitigation Protocols</li>
                        </ul>
                    </div>
                    <div className="flex-1 w-full glass-card p-4 relative h-80 flex items-center justify-center overflow-hidden">
                        {/* Abstract Network Diagram Mockup */}
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
                        <div className="relative w-full h-full flex items-center justify-between px-10">
                            <div className="w-16 h-16 rounded-lg bg-cyber-accent/20 border border-cyber-accent flex items-center justify-center z-10">
                                <User className="text-cyber-accent" />
                            </div>
                            <div className="flex-1 h-[2px] bg-gradient-to-r from-cyber-accent to-cyber-neon relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-20 h-full bg-white opacity-50 blur-sm animate-[translateX_2s_linear_infinite]"></div>
                            </div>
                            <div className="w-24 h-24 rounded-full bg-cyber-surface border-2 border-cyber-neon flex items-center justify-center z-10 shadow-[0_0_30px_rgba(0,255,65,0.2)]">
                                <Server size={40} className="text-cyber-neon" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="w-full border-t border-cyber-accent/20 py-8 px-8 text-center text-cyber-muted text-sm glass-panel rounded-none border-x-0 border-b-0">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
                    <p>&copy; 2026 SmartVPN Security Platform. All rights reserved.</p>
                    <div className="flex gap-4">
                        <a href="#" className="hover:text-cyber-neon transition-colors">Documentation</a>
                        <a href="#" className="hover:text-cyber-neon transition-colors">API Reference</a>
                        <a href="#" className="hover:text-cyber-neon transition-colors">Contact Support</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;
