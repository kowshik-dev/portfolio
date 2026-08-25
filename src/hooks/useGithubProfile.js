import { useEffect, useState } from 'react';

const fallback = { public_repos: 2, followers: 0, following: 0, html_url: 'https://github.com/kowshik-dev' };
const fallbackRepos = [
  { id: 1, name: 'erp-c', description: 'Terminal-first ERP management architecture.', language: 'C', html_url: 'https://github.com/kowshik-dev/erp-c', stargazers_count: 0 },
  { id: 2, name: 'StudentToolkit', description: 'A practical academic assistant application.', language: 'Java', html_url: 'https://github.com/kowshik-dev/StudentToolkit', stargazers_count: 0 },
];

export default function useGithubProfile(username) {
  const [state, setState] = useState({ data: fallback, repos: fallbackRepos, loading: true, live: false });
  useEffect(() => {
    const controller = new AbortController();
    Promise.all([
      fetch(`https://api.github.com/users/${username}`, { signal: controller.signal }),
      fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=4`, { signal: controller.signal }),
    ])
      .then(async ([profileResponse, reposResponse]) => {
        if (!profileResponse.ok || !reposResponse.ok) throw new Error('GitHub request failed');
        return [await profileResponse.json(), await reposResponse.json()];
      })
      .then(([data, repos]) => setState({ data, repos, loading: false, live: true }))
      .catch((error) => {
        if (error.name !== 'AbortError') setState({ data: fallback, repos: fallbackRepos, loading: false, live: false });
      });
    return () => controller.abort();
  }, [username]);
  return state;
}
