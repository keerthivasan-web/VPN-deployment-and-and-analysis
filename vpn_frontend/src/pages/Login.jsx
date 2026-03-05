import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldAlert, Mail, Lock, LogIn } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const formData = new URLSearchParams();
            formData.append('username', email);
            formData.append('password', password);

            const response = await fetch(`${import.meta.env.VITE_API_URL}/token`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: formData,
            });

            if (response.ok) {
                const data = await response.json();
                localStorage.setItem('access_token', data.access_token);
                navigate('/dashboard');
            } else {
                alert('Authentication failed. Verify your access key.');
            }
        } catch (error) {
            console.error('Login error:', error);
            alert('A network exception occurred connecting to the backend auth node.');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center relative bg-cyber-background">
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyber-accent/10 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyber-danger/10 rounded-full blur-[120px]"></div>
            </div>

            <div className="w-full max-w-md glass-panel p-8 relative z-10 animate-fade-in shadow-[0_0_50px_rgba(0,191,255,0.1)]">
                <div className="flex flex-col items-center mb-8">
                    <div className="w-16 h-16 bg-cyber-surface rounded-full border border-cyber-accent/50 flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(0,191,255,0.2)]">
                        <ShieldAlert size={32} className="text-cyber-neon" />
                    </div>
                    <h2 className="text-3xl font-bold text-white heading-glitch">System Login</h2>
                    <p className="text-cyber-muted mt-2 text-sm text-center">Secure Authentication Required</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-cyber-text">Email Operator ID</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-cyber-muted" size={18} />
                            <input
                                type="text"
                                className="input-field pl-10"
                                placeholder="admin@smartvpn.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-cyber-text">Access Key</label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-cyber-muted" size={18} />
                            <input
                                type="password"
                                className="input-field pl-10"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                        <label className="flex items-center gap-2 cursor-pointer group">
                            <input type="checkbox" className="form-checkbox text-cyber-accent bg-cyber-surface border-cyber-accent/50 rounded pointer-events-none" />
                            <span className="text-cyber-muted group-hover:text-cyber-text transition-colors">Remember Session</span>
                        </label>
                        <a href="#" className="flex items-center gap-1 text-cyber-accent hover:text-cyber-neon transition-colors">
                            Forgot Key?
                        </a>
                    </div>

                    <button type="submit" className="w-full btn-primary flex justify-center items-center gap-2 py-3 text-lg mt-4">
                        <LogIn size={20} /> Authorize Access
                    </button>
                </form>

                <p className="mt-8 relative z-10 text-center text-sm text-cyber-muted animate-fade-in">
                    Unauthorized access is strictly prohibited. <br />
                    <Link to="/register" className="text-cyber-accent hover:text-cyber-neon mt-2 inline-block">Request Access Clearance</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
