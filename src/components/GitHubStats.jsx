import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function GitHubStats() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://api.github.com/users/baby-ghost1')
      .then((res) => res.json())
      .then((data) => {
        setStats({
          repos: data.public_repos,
          followers: data.followers,
          following: data.following,
          avatar: data.avatar_url,
        });
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading || !stats) return null;

  return (
    <section className="py-16 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[#1a1b26] rounded-xl border border-white/10 overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center gap-2 px-4 py-3 bg-[#16161e] border-b border-white/5">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
            </div>
            <span className="ml-2 text-xs text-gray-500 font-mono">github-stats.sh</span>
          </div>

          {/* Content */}
          <div className="p-6 flex flex-col sm:flex-row items-center gap-6">
            {/* Avatar */}
            <img
              src={stats.avatar}
              alt="GitHub Avatar"
              className="w-20 h-20 rounded-full border-2 border-primary/30"
            />

            {/* Stats */}
            <div className="flex-1 w-full">
              <div className="font-mono text-sm text-gray-500 mb-3">
                <span className="text-[#27c93f]">$</span> gh api users/baby-ghost1
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">{stats.repos}</div>
                  <div className="text-xs text-gray-400 font-mono">Repos</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">{stats.followers}</div>
                  <div className="text-xs text-gray-400 font-mono">Followers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">{stats.following}</div>
                  <div className="text-xs text-gray-400 font-mono">Following</div>
                </div>
              </div>
            </div>

            {/* Link */}
            <a
              href="https://github.com/baby-ghost1"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 border border-primary/30 text-primary text-xs font-mono rounded-lg hover:bg-primary/10 transition-all"
            >
              <i className="fa-brands fa-github" />
              View Profile
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
