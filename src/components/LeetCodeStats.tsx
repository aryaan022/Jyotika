import { motion } from "framer-motion";
import { Code, ExternalLink, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";

interface LeetCodeData {
  totalSolved: number;
  totalQuestions: number;
  easySolved: number;
  totalEasy: number;
  mediumSolved: number;
  totalMedium: number;
  hardSolved: number;
  totalHard: number;
  acceptanceRate: number;
  ranking: number;
}

const LeetCodeStats = () => {
  const [stats, setStats] = useState<LeetCodeData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchStats = async () => {
    setLoading(true);
    setError(false);
    try {
      // Try alfa-leetcode-api first (more reliable)
      const response = await fetch(
        "https://alfa-leetcode-api.onrender.com/JYOTIKA04/solved"
      );
      if (!response.ok) throw new Error("Failed to fetch");
      const data = await response.json();
      
      // Also fetch contest/ranking info
      const profileRes = await fetch(
        "https://alfa-leetcode-api.onrender.com/JYOTIKA04/"
      );
      const profileData = profileRes.ok ? await profileRes.json() : {};

      setStats({
        totalSolved: data.solvedProblem || 0,
        totalQuestions: data.totalSubmissionNum?.[0]?.count || 3500,
        easySolved: data.easySolved || 0,
        totalEasy: data.totalSubmissionNum?.[1]?.count || 850,
        mediumSolved: data.mediumSolved || 0,
        totalMedium: data.totalSubmissionNum?.[2]?.count || 1800,
        hardSolved: data.hardSolved || 0,
        totalHard: data.totalSubmissionNum?.[3]?.count || 800,
        acceptanceRate: parseFloat(data.acceptanceRate) || 0,
        ranking: profileData.ranking || 0,
      });
      
      // Cache the data
      localStorage.setItem("leetcode_cache", JSON.stringify({
        data: stats,
        timestamp: Date.now()
      }));
    } catch (err) {
      setError(true);
      setStats({
        totalSolved: 117,
        totalQuestions: 3787,
        easySolved: 46,
        totalEasy: 918,
        mediumSolved: 57,
        totalMedium: 1974,
        hardSolved: 14,
        totalHard: 895,
        acceptanceRate: 81.07,
        ranking: 1220925,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 300000);
    return () => clearInterval(interval);
  }, []);

  const ProgressBar = ({ 
    solved, 
    total, 
    color, 
    label 
  }: { 
    solved: number; 
    total: number; 
    color: string; 
    label: string;
  }) => {
    const percentage = total > 0 ? (solved / total) * 100 : 0;
    
    return (
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className={color}>{label}</span>
          <span className="text-muted-foreground">
            {solved} / {total}
          </span>
        </div>
        <div className="h-2 bg-secondary rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 1, delay: 0.2 }}
            className={`h-full rounded-full ${
              label === "Easy" 
                ? "bg-green-500" 
                : label === "Medium" 
                ? "bg-yellow-500" 
                : "bg-red-500"
            }`}
          />
        </div>
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="bg-card p-6 rounded-xl border border-border/50 hover:border-primary/30 transition-all duration-300"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#FFA116]/10 flex items-center justify-center">
            <Code className="w-5 h-5 text-[#FFA116]" />
          </div>
          <div>
            <h3 className="font-sora font-semibold">LeetCode</h3>
            <a
              href="https://leetcode.com/u/JYOTIKA04/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-muted-foreground hover:text-primary flex items-center gap-1"
            >
              @JYOTIKA04 <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
        <button
          onClick={fetchStats}
          disabled={loading}
          className="p-2 rounded-lg hover:bg-secondary transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 text-muted-foreground ${loading ? "animate-spin" : ""}`} />
        </button>
      </div>

      {loading && !stats ? (
        <div className="flex items-center justify-center h-32">
          <RefreshCw className="w-6 h-6 text-primary animate-spin" />
        </div>
      ) : (
        <div className="space-y-6">
          {/* Total Solved */}
          <div className="text-center pb-4 border-b border-border/50">
            <p className="text-4xl font-bold text-gradient">{stats?.totalSolved || 0}</p>
            <p className="text-sm text-muted-foreground">Problems Solved</p>
          </div>

          {/* Difficulty Progress Bars */}
          <div className="space-y-4">
            <ProgressBar
              solved={stats?.easySolved || 0}
              total={stats?.totalEasy || 0}
              color="text-green-400"
              label="Easy"
            />
            <ProgressBar
              solved={stats?.mediumSolved || 0}
              total={stats?.totalMedium || 0}
              color="text-yellow-400"
              label="Medium"
            />
            <ProgressBar
              solved={stats?.hardSolved || 0}
              total={stats?.totalHard || 0}
              color="text-red-400"
              label="Hard"
            />
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-border/50">
            <div className="text-center">
              <p className="text-lg font-semibold text-foreground">{stats?.acceptanceRate?.toFixed(1)}%</p>
              <p className="text-xs text-muted-foreground">Acceptance</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold text-foreground">
                {stats?.ranking ? stats.ranking.toLocaleString() : "N/A"}
              </p>
              <p className="text-xs text-muted-foreground">Ranking</p>
            </div>
          </div>

          {error && (
            <p className="text-xs text-muted-foreground text-center">Using cached data</p>
          )}
        </div>
      )}
    </motion.div>
  );
};

export default LeetCodeStats;
