import { useEffect, useState } from 'react';
import { getRepoStats } from '../../lib/github';
import { Star, GitFork, AlertCircle } from 'lucide-react';

interface GithubStatsProps {
    repoUrl: string;
}

export default function GithubStats({ repoUrl }: GithubStatsProps) {
    const [stats, setStats] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            // Extract owner and repo from URL
            // Expected format: https://github.com/owner/repo
            try {
                const parts = repoUrl.split('/');
                const owner = parts[parts.length - 2];
                const repo = parts[parts.length - 1];

                if (owner && repo) {
                    const data = await getRepoStats(owner, repo);
                    setStats(data);
                }
            } catch (e) {
                console.error("Failed to parse repo url or fetch stats");
            } finally {
                setLoading(false);
            }
        };

        if (repoUrl) fetchStats();
    }, [repoUrl]);

    if (loading) return <div className="h-20 animate-pulse bg-white/5 rounded-xl block w-full" />;

    if (!stats) return null;

    return (
        <div className="grid grid-cols-3 gap-4">
            <div className="bg-white/5 p-4 rounded-xl border border-white/10 flex flex-col items-center">
                <Star className="text-yellow-400 mb-2" size={20} />
                <span className="text-xl font-bold text-white">{stats.stargazers_count}</span>
                <span className="text-xs text-gray-400 uppercase">Stars</span>
            </div>

            <div className="bg-white/5 p-4 rounded-xl border border-white/10 flex flex-col items-center">
                <GitFork className="text-blue-400 mb-2" size={20} />
                <span className="text-xl font-bold text-white">{stats.forks_count}</span>
                <span className="text-xs text-gray-400 uppercase">Forks</span>
            </div>

            <div className="bg-white/5 p-4 rounded-xl border border-white/10 flex flex-col items-center">
                <AlertCircle className="text-green-400 mb-2" size={20} />
                <span className="text-xl font-bold text-white">{stats.open_issues_count}</span>
                <span className="text-xs text-gray-400 uppercase">Issues</span>
            </div>
        </div>
    );
}
