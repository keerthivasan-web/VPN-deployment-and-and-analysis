import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, Mail, Lock, User, Briefcase } from 'lucide-react';

const Register = () => {
    const [formData, setFormData] = useState({
        fullName: '', email: '', password: '', confirmPassword: '', role: 'Analyst'
    });
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            alert('Access Keys do not match!');
            return;
        }

        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: formData.email,
                    full_name: formData.fullName,
                    role: formData.role,
                    password: formData.password
                })
            });

            if (response.ok) {
                alert('Clearance Request Approved! You can now authenticate.');
                navigate('/login');
            } else {
                const errorData = await response.json();
                alert(`Registration failed: ${errorData.detail}`);
            }
        } catch (error) {
            console.error('Registration error:', error);
            alert('A network exception occurred connecting to the backend auth node.');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center relative bg-cyber-background py-12">
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-cyber-neon/10 rounded-full blur-[120px]"></div>
            </div>

            <div className="w-full max-w-lg glass-panel p-8 relative z-10 shadow-[0_0_50px_rgba(0,255,65,0.05)]">
                <div className="flex flex-col items-center mb-8">
                    <div className="w-16 h-16 bg-cyber-surface rounded-full border border-cyber-neon/50 flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(0,255,65,0.2)]">
                        <UserPlus size={32} className="text-cyber-neon" />
                    </div>
                    <h2 className="text-3xl font-bold text-white heading-glitch">Operator Registration</h2>
                    <p className="text-cyber-muted mt-2 text-sm text-center">Request system access clearance</p>
                </div>

                <form onSubmit={handleRegister} className="space-y-5">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-cyber-text">Full Name</label>
                        <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-cyber-muted" size={18} />
                            <input type="text" className="input-field pl-10" placeholder="John Doe" value={formData.fullName} onChange={e => setFormData({ ...formData, fullName: e.target.value })} required />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-cyber-text">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-cyber-muted" size={18} />
                            <input type="email" className="input-field pl-10" placeholder="john.doe@smartvpn.com" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} required />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-cyber-text">Access Key</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-cyber-muted" size={18} />
                                <input type="password" className="input-field pl-10" placeholder="••••••••" value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} required />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-cyber-text">Confirm Key</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-cyber-muted" size={18} />
                                <input type="password" className="input-field pl-10" placeholder="••••••••" value={formData.confirmPassword} onChange={e => setFormData({ ...formData, confirmPassword: e.target.value })} required />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-cyber-text">Requested Clearance Level</label>
                        <div className="relative">
                            <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-cyber-muted z-10" size={18} />
                            <select className="input-field pl-10 appearance-none bg-cyber-surface text-white" value={formData.role} onChange={e => setFormData({ ...formData, role: e.target.value })}>
                                <option value="Analyst">Security Analyst (Read-Only)</option>
                                <option value="Admin">System Administrator (Full Access)</option>
                            </select>
                        </div>
                    </div>

                    <button type="submit" className="w-full btn-success flex justify-center items-center gap-2 py-3 text-lg mt-6">
                        Submit Clearance Request
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-cyber-muted">
                    Already have clearance? <Link to="/login" className="text-cyber-neon hover:text-white transition-colors">Authorize Here</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
