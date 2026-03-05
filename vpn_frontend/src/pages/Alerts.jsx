import React from 'react';
import { ShieldAlert, TerminalSquare, AlertTriangle, ShieldX } from 'lucide-react';

const Alerts = () => {
    const [alerts, setAlerts] = React.useState([]);

    React.useEffect(() => {
        const fetchAlerts = async () => {
            try {
                const token = localStorage.getItem('access_token');
                const response = await fetch(`${import.meta.env.VITE_API_URL}/alerts`, {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                });
                if (!response.ok) {
                    console.error('Failed to fetch alerts', response.status);
                    return;
                }
                const data = await response.json();
                // Transform backend alert fields to match UI expectations
                const transformed = data.map(alert => ({
                    type: alert.alert_type,
                    ip: alert.source_ip,
                    severity: alert.severity.charAt(0).toUpperCase() + alert.severity.slice(1),
                    time: 'Just now', // placeholder; could be enhanced with timestamp
                    action: alert.recommended_action
                }));
                setAlerts(transformed);
            } catch (err) {
                console.error('Error fetching alerts', err);
            }
        };
        fetchAlerts();
    }, []);


    const getStyle = (sev) => {
        switch (sev) {
            case 'Critical': return 'text-cyber-danger bg-cyber-danger/10 border-cyber-danger';
            case 'High': return 'text-cyber-warning bg-cyber-warning/10 border-cyber-warning';
            default: return 'text-cyber-accent bg-cyber-accent/10 border-cyber-accent';
        }
    };

    const getIcon = (sev) => {
        switch (sev) {
            case 'Critical': return <ShieldX size={20} />;
            case 'High': return <AlertTriangle size={20} />;
            default: return <TerminalSquare size={20} />;
        }
    };

    return (
        <div className="animate-fade-in space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-white heading-glitch flex items-center gap-3">
                    <ShieldAlert size={28} className="text-cyber-danger" /> Incident Response
                </h1>
                <p className="text-cyber-muted mt-1">Autonomous threat detection and mitigation center.</p>
            </div>

            <div className="grid gap-4">
                {alerts.map((alert, i) => (
                    <div key={i} className={`glass-card p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-l-4 ${getStyle(alert.severity).split(' ')[2]}`}>
                        <div className="flex items-start gap-4">
                            <div className={`p-3 rounded-full ${getStyle(alert.severity)}`}>
                                {getIcon(alert.severity)}
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white mb-1 tracking-wide">{alert.type.toUpperCase()}</h3>
                                <div className="flex gap-4 text-sm font-mono text-cyber-muted">
                                    <span>SRC: {alert.ip}</span>
                                    <span>T-MINUS: {alert.time}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 w-full md:w-auto mt-4 md:mt-0">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${getStyle(alert.severity)}`}>
                                {alert.severity}
                            </span>
                            <button className="flex-1 md:flex-none btn-primary !py-1 !px-4 text-sm whitespace-nowrap">
                                {alert.action}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Alerts;
