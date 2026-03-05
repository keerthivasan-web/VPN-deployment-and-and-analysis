import { useState } from 'react';
import { Users as UsersIcon, UserPlus, Trash2, Edit, X, Lock, Mail, User, Briefcase } from 'lucide-react';

const Users = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        role: 'Analyst',
        password: ''
    });

    const handleProvision = async (e) => {
        e.preventDefault();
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
                alert('Operator Successfully Provisioned!');
                setIsModalOpen(false);
                setFormData({ fullName: '', email: '', role: 'Analyst', password: '' });
                // Note: To fully update the UI list, we would also fetch the new user from a GET /users endpoint.
            } else {
                const errorData = await response.json();
                alert(`Provisioning failed: ${errorData.detail}`);
            }
        } catch (error) {
            console.error('Provisioning error:', error);
            alert('A network exception occurred connecting to the backend auth node.');
        }
    };

    const users = [
        { name: 'System Administrator', email: 'admin@smartvpn.com', role: 'Admin', status: 'Active' },
        { name: 'Security Operations', email: 'secops@smartvpn.com', role: 'Analyst', status: 'Active' },
        { name: 'Network Engineer', email: 'neteng@smartvpn.com', role: 'Analyst', status: 'Inactive' },
    ];

    return (
        <div className="animate-fade-in space-y-6">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-white heading-glitch flex items-center gap-3">
                        <UsersIcon size={28} className="text-cyber-accent" /> Operator Management
                    </h1>
                </div>
                <button
                    className="btn-success flex items-center gap-2"
                    onClick={() => setIsModalOpen(true)}
                >
                    <UserPlus size={18} /> Provision Access
                </button>
            </div>

            <div className="glass-panel p-6">
                <table className="w-full text-left">
                    <thead className="bg-cyber-surface/50 border-b border-cyber-accent/20">
                        <tr>
                            <th className="p-4 text-cyber-muted text-sm font-semibold uppercase">Operator</th>
                            <th className="p-4 text-cyber-muted text-sm font-semibold uppercase">Clearance</th>
                            <th className="p-4 text-cyber-muted text-sm font-semibold uppercase">Status</th>
                            <th className="p-4 text-cyber-muted text-sm font-semibold uppercase text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-cyber-accent/10">
                        {users.map((u, i) => (
                            <tr key={i} className="hover:bg-cyber-surface/30">
                                <td className="p-4">
                                    <p className="text-white font-medium">{u.name}</p>
                                    <p className="text-xs text-cyber-muted font-mono">{u.email}</p>
                                </td>
                                <td className="p-4 text-cyber-accent text-sm font-mono">{u.role}</td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 rounded text-xs uppercase font-bold ${u.status === 'Active' ? 'bg-cyber-neon/10 text-cyber-neon' : 'bg-cyber-muted/10 text-cyber-muted'}`}>
                                        {u.status}
                                    </span>
                                </td>
                                <td className="p-4 flex justify-end text-right gap-3">
                                    <button className="text-cyber-accent hover:text-white"><Edit size={18} /></button>
                                    <button className="text-cyber-danger hover:text-white"><Trash2 size={18} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {/* Provision Access Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-cyber-background/80 backdrop-blur-sm animate-fade-in">
                    <div className="w-full max-w-lg glass-panel p-8 relative shadow-[0_0_50px_rgba(0,255,65,0.05)] border border-cyber-accent/30 rounded-2xl transform transition-all shadow-xl">
                        {/* Close Button */}
                        <button
                            className="absolute top-4 right-4 text-cyber-muted hover:text-white transition-colors p-2 bg-cyber-surface/50 rounded-full hover:bg-cyber-danger/20 hover:text-cyber-danger"
                            onClick={() => setIsModalOpen(false)}
                        >
                            <X size={20} />
                        </button>

                        <div className="flex flex-col items-center mb-6">
                            <div className="w-14 h-14 bg-cyber-surface rounded-full border border-cyber-neon/50 flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(0,255,65,0.2)]">
                                <UserPlus size={28} className="text-cyber-neon" />
                            </div>
                            <h2 className="text-2xl font-bold text-white heading-glitch">Provision New Operator</h2>
                            <p className="text-cyber-muted mt-1 text-sm text-center">Grant system access to a new user</p>
                        </div>

                        <form className="space-y-4" onSubmit={handleProvision}>
                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-cyber-muted uppercase tracking-wider">Operator Name</label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-cyber-muted" size={16} />
                                    <input type="text" className="input-field pl-10" placeholder="Jane Doe" value={formData.fullName} onChange={e => setFormData({ ...formData, fullName: e.target.value })} required />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-cyber-muted uppercase tracking-wider">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-cyber-muted" size={16} />
                                    <input type="email" className="input-field pl-10" placeholder="jane.doe@smartvpn.com" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} required />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-cyber-muted uppercase tracking-wider">Temporary Access Key</label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-cyber-muted" size={16} />
                                    <input type="password" className="input-field pl-10" placeholder="••••••••" value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} required />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-cyber-muted uppercase tracking-wider">Clearance Level</label>
                                <div className="relative">
                                    <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-cyber-muted z-10" size={16} />
                                    <select className="input-field pl-10 appearance-none bg-cyber-surface text-white" value={formData.role} onChange={e => setFormData({ ...formData, role: e.target.value })}>
                                        <option value="Analyst">Security Analyst (Read-Only)</option>
                                        <option value="Admin">System Administrator (Full Access)</option>
                                    </select>
                                </div>
                            </div>

                            <div className="pt-4 flex gap-4">
                                <button type="button" className="flex-1 py-3 px-4 rounded-xl border border-cyber-accent/20 text-cyber-muted hover:text-white hover:bg-cyber-surface transition-colors font-bold tracking-wide" onClick={() => setIsModalOpen(false)}>
                                    CANCEL
                                </button>
                                <button type="submit" className="flex-1 btn-success py-3 px-4 rounded-xl font-bold tracking-wide shadow-[0_0_15px_rgba(0,255,65,0.3)]">
                                    PROVISION
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Users;
