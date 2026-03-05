import { Activity, Radio, BarChart2 } from 'lucide-react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler, BarElement } from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler, BarElement);

const Traffic = () => {
    const protocolData = {
        labels: ['WireGuard', 'OpenVPN (UDP)', 'IPSec', 'HTTPS', 'DNS'],
        datasets: [
            {
                label: 'Bandwidth (GB)',
                data: [420, 150, 80, 50, 10],
                backgroundColor: [
                    'rgba(0, 255, 65, 0.8)',
                    'rgba(0, 191, 255, 0.8)',
                    'rgba(255, 153, 0, 0.8)',
                    'rgba(128, 128, 128, 0.8)',
                    'rgba(255, 0, 60, 0.8)'
                ],
            }
        ]
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
            y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#808080' } },
            x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#808080' } },
        }
    };

    return (
        <div className="animate-fade-in space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-white heading-glitch flex items-center gap-3">
                    <Activity size={28} className="text-cyber-accent" /> Traffic Analysis
                </h1>
                <p className="text-cyber-muted mt-1">Deep packet inspection and protocol distribution metrics.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="glass-panel p-6 min-h-[400px]">
                    <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                        <BarChart2 className="text-cyber-accent" /> Protocol Distribution
                    </h3>
                    <div className="h-[300px]">
                        <Bar options={chartOptions} data={protocolData} />
                    </div>
                </div>

                <div className="glass-panel p-6 flex flex-col gap-4">
                    <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                        <Radio className="text-cyber-neon" /> Live Packet Sniffer
                    </h3>

                    <div className="flex-1 bg-[#050508] p-4 rounded-lg font-mono text-xs overflow-hidden border border-cyber-accent/20 space-y-2">
                        {[...Array(8)].map((_, i) => (
                            <div key={i} className="flex gap-4 text-cyber-muted animate-pulse-slow" style={{ animationDelay: `${i * 0.2}s` }}>
                                <span className="text-cyber-accent">14:0{i}:2{i}.12</span>
                                <span className="text-white">IP 192.168.1.{10 + i} &gt; 10.0.0.{50 - i}:</span>
                                <span className={`${i % 3 === 0 ? 'text-cyber-warning' : 'text-cyber-neon'}`}>
                                    {i % 3 === 0 ? 'TCP 443' : 'UDP 51820'} length {120 + i * 15}
                                </span>
                                <span className="truncate opacity-50">[Encrypted Payload...]</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Traffic;
