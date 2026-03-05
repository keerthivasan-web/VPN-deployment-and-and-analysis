import { Cpu, Activity, Zap } from 'lucide-react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const Performance = () => {
    const perfData = {
        labels: ['10M', '20M', '30M', '40M', '50M', '60M'],
        datasets: [
            {
                label: 'VPN Tunnel Throughput (Mbps)',
                data: [120, 115, 122, 110, 130, 125],
                borderColor: '#00bfff',
                backgroundColor: 'rgba(0, 191, 255, 0.1)',
                tension: 0.4,
                fill: true,
            },
            {
                label: 'Normal Internet Baseline (Mbps)',
                data: [150, 145, 148, 142, 155, 150],
                borderColor: '#808080',
                backgroundColor: 'rgba(128, 128, 128, 0.05)',
                tension: 0.4,
                fill: true,
            }
        ]
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { color: '#e0e0e0' } } },
        scales: {
            y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#808080' } },
            x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#808080' } },
        }
    };

    return (
        <div className="animate-fade-in space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-white heading-glitch flex items-center gap-3">
                    <Cpu size={28} className="text-cyber-accent" /> Telemetry & Performance
                </h1>
                <p className="text-cyber-muted mt-1">Analyze network latency, throughput, and cryptographic overhead.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-card p-6 border-l-4 border-cyber-accent">
                    <h4 className="text-cyber-muted mb-2 text-sm uppercase font-bold tracking-wider">Average Latency</h4>
                    <p className="text-3xl font-mono text-white">42<span className="text-cyber-accent text-lg">ms</span></p>
                </div>
                <div className="glass-card p-6 border-l-4 border-cyber-warning">
                    <h4 className="text-cyber-muted mb-2 text-sm uppercase font-bold tracking-wider">Packet Loss</h4>
                    <p className="text-3xl font-mono text-white">0.05<span className="text-cyber-warning text-lg">%</span></p>
                </div>
                <div className="glass-card p-6 border-l-4 border-cyber-neon">
                    <h4 className="text-cyber-muted mb-2 text-sm uppercase font-bold tracking-wider">Crypto Overhead</h4>
                    <p className="text-3xl font-mono text-white">12<span className="text-cyber-neon text-lg">%</span></p>
                </div>
            </div>

            <div className="glass-panel p-6 min-h-[400px]">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <Activity className="text-cyber-accent" /> Baseline Comparison (VPN vs Direct)
                </h3>
                <div className="h-[300px]">
                    <Line options={chartOptions} data={perfData} />
                </div>
            </div>
        </div>
    );
};

export default Performance;
