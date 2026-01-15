import React, { useEffect, useState } from 'react';
import api from '../services/api';
import StatsCard from '../components/StatsCard';
import { CheckCircle, Clock, AlertCircle, List, Activity } from 'lucide-react';

const DashboardPage = () => {
    const [stats, setStats] = useState({
        totalTasks: 0,
        completedTasks: 0,
        pendingTasks: 0,
        inProgressTasks: 0,
        highPriorityTasks: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('/tasks/stats');
                setStats(response.data);
            } catch (error) {
                console.error("Error fetching stats", error);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-sm text-gray-500">Overview of your productivity</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard
                    title="Total Tasks"
                    value={stats.totalTasks}
                    icon={List}
                    color="indigo"
                />
                <StatsCard
                    title="Completed"
                    value={stats.completedTasks}
                    icon={CheckCircle}
                    color="green"
                />
                <StatsCard
                    title="In Progress"
                    value={stats.inProgressTasks}
                    icon={Activity}
                    color="blue"
                />
                <StatsCard
                    title="Pending"
                    value={stats.pendingTasks}
                    icon={Clock}
                    color="yellow"
                />
                <StatsCard
                    title="High Priority"
                    value={stats.highPriorityTasks}
                    icon={AlertCircle}
                    color="red"
                />
            </div>

            {/* Could add a recent tasks table or charts here later */}
        </div>
    );
};

export default DashboardPage;
