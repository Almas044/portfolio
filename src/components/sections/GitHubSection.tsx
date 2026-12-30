import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { PROFILE, PROJECTS } from '../../data/portfolio';

interface GitHubUser {
  login: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
  avatar_url: string;
  created_at: string;
}

interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  updated_at: string;
  default_branch: string;
}

const VERIFIED_FALLBACK_USER: GitHubUser = {
  login: 'Almas044',
  name: 'almas04',
  bio: 'Formula 1 Enthusiast | Full-Stack Developer | AI Explorer — Building innovative web applications and solving real-world problems through technology.',
  public_repos: 1,
  followers: 4,
  following: 3,
  html_url: 'https://github.com/Almas044',
  avatar_url: 'https://avatars.githubusercontent.com/u/235539866?v=4',
  created_at: '2025-10-01T15:33:52Z',
};

const VERIFIED_FALLBACK_REPOS: GitHubRepo[] = [
  {
    id: 1515716426,
    name: 'Almas044',
    full_name: 'Almas044/Almas044',
    html_url: 'https://github.com/Almas044/Almas044',
    description: 'GitHub profile README, engineering spec, and featured build showcase for almas04.',
    language: 'Markdown',
    updated_at: '2026-12-28T21:55:32Z',
    default_branch: 'main',
  },
];

export const GitHubSection: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [user, setUser] = useState<GitHubUser>(VERIFIED_FALLBACK_USER);
  const [repos, setRepos] = useState<GitHubRepo[]>(VERIFIED_FALLBACK_REPOS);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchGitHub() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PROFILE.githubUsername}`, {
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${PROFILE.githubUsername}/repos?per_page=10&sort=updated`,
            { signal: controller.signal }
          ),
        ]);

        if (userRes.ok) {
          const userData = (await userRes.json()) as GitHubUser;
          setUser(userData);
          setIsLive(true);
        }

        if (reposRes.ok) {
          const reposData = (await reposRes.json()) as GitHubRepo[];
          if (Array.isArray(reposData) && reposData.length > 0) {
            setRepos(reposData);
          }
        }
      } catch {
        // Retain verified fallback snapshot cleanly
      }
    }

    fetchGitHub();
    return () => controller.abort();
  }, []);

  const joinedDate = new Date(user.created_at).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });

  return (
    <section
      id="github"
      className="relative border-y border-[#F1F0E9]/10 bg-[#0D1020] px-5 py-24 sm:px-8 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#F1F0E9]/12 pb-8 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[11px] tracking-[0.22em] text-[#F4E342]">
              07 / GITHUB &amp; PUBLIC ACTIVITY
            </span>
            <h2 className="mt-3 font-display text-4xl leading-[0.95] tracking-tight text-[#F1F0E9] sm:text-6xl">
              MY DIGITAL{' '}
              <span className="font-serif font-normal italic text-[#F4E342]">workshop.</span>
            </h2>
          </div>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-b border-[#F4E342] pb-0.5 font-mono text-xs tracking-widest text-[#F4E342] uppercase transition-colors hover:text-[#F1F0E9]"
          >
            <Github className="h-3.5 w-3.5" />
            <span>github.com/Almas044</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Clean Profile Ledger */}
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
            whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="border border-[#F1F0E9]/15 bg-[#080A12] p-7 lg:col-span-5"
          >
            <div className="flex items-center justify-between font-mono text-[11px] text-[#A2A5B3]">
              <span className="text-[#F4E342]">
                {isLive ? 'LIVE GITHUB API' : 'VERIFIED SNAPSHOT'}
              </span>
              <span>JOINED {joinedDate.toUpperCase()}</span>
            </div>

            <div className="mt-6 flex items-center gap-4">
              <img
                src={user.avatar_url}
                alt="Almas044 GitHub avatar"
                className="h-14 w-14 border border-[#F1F0E9]/25 object-cover"
                loading="lazy"
              />
              <div>
                <h3 className="font-heading text-xl font-bold text-[#F1F0E9]">
                  {user.name || 'almas04'}
                </h3>
                <a
                  href={user.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-[#F4E342] hover:underline"
                >
                  @{user.login}
                </a>
              </div>
            </div>

            <p className="mt-5 font-body text-sm leading-relaxed text-[#A2A5B3]">
              {user.bio || PROFILE.tagline}
            </p>

            {/* Ruled Public Stats */}
            <div className="mt-7 grid grid-cols-3 divide-x divide-[#F1F0E9]/12 border-t border-[#F1F0E9]/12 pt-5">
              <div className="pr-3">
                <p className="font-display text-2xl text-[#F4E342]">{user.public_repos}</p>
                <p className="mt-0.5 font-mono text-[10px] tracking-wider text-[#A2A5B3]">
                  PUBLIC REPO
                </p>
              </div>
              <div className="px-3">
                <p className="font-display text-2xl text-[#F1F0E9]">{user.followers}</p>
                <p className="mt-0.5 font-mono text-[10px] tracking-wider text-[#A2A5B3]">
                  FOLLOWERS
                </p>
              </div>
              <div className="pl-3">
                <p className="font-display text-2xl text-[#F1F0E9]">{user.following}</p>
                <p className="mt-0.5 font-mono text-[10px] tracking-wider text-[#A2A5B3]">
                  FOLLOWING
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Public Repository & Workshop Index */}
          <div className="space-y-8 lg:col-span-7">
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-[0.2em] text-[#A2A5B3]">
                  PUBLIC REPOSITORIES
                </span>
                <a
                  href={PROFILE.githubReposUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-[#F4E342] hover:underline"
                >
                  View all →
                </a>
              </div>

              <div className="divide-y divide-[#F1F0E9]/10 border-y border-[#F1F0E9]/10">
                {repos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between gap-3 py-5 transition-colors sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="font-heading text-base font-bold text-[#F1F0E9] transition-colors group-hover:text-[#F4E342]">
                          {repo.full_name}
                        </span>
                        <span className="font-mono text-[10px] text-[#A2A5B3]">
                          [{repo.default_branch}]
                        </span>
                      </div>
                      <p className="mt-1 font-body text-sm text-[#A2A5B3]">
                        {repo.description || 'GitHub profile README and engineering spec.'}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-3 font-mono text-xs text-[#F4E342]">
                      {repo.language && <span>{repo.language}</span>}
                      <ArrowUpRight className="h-4 w-4 text-[#A2A5B3] transition-colors group-hover:text-[#F4E342]" />
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Build Index */}
            <div>
              <span className="mb-4 block font-mono text-[11px] tracking-[0.2em] text-[#A2A5B3]">
                FEATURED BUILDS INDEX
              </span>
              <div className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                {PROJECTS.map((proj) => (
                  <a
                    key={proj.id}
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between border-b border-[#F1F0E9]/10 pb-3 transition-colors hover:border-[#F4E342]"
                  >
                    <div>
                      <span className="font-mono text-[10px] text-[#F4E342]">
                        {proj.number}
                      </span>
                      <p className="mt-0.5 font-heading text-sm font-semibold text-[#F1F0E9] transition-colors group-hover:text-[#F4E342]">
                        {proj.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-[#A2A5B3]">
                        {proj.technologies.slice(0, 3).join(' · ')}
                      </p>
                    </div>
                    <ArrowUpRight className="mt-1 h-3.5 w-3.5 shrink-0 text-[#A2A5B3] group-hover:text-[#F4E342]" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
