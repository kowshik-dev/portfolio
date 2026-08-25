import Icon from '../ui/Icon';
import Reveal from '../ui/Reveal';
import useGithubProfile from '../../hooks/useGithubProfile';
import { person } from '../../data/portfolio';

export default function Github() {
  const { data, repos, loading, live } = useGithubProfile(person.handle);
  return <section id="github" className="section-wrap">
    <Reveal className="github-heading"><div><span className="section-kicker">Open source</span><h2 className="section-title">Building and learning in public.</h2></div><a className="github-heading-link" href={data.html_url} target="_blank" rel="noreferrer">Explore profile <span>↗</span></a></Reveal>
    <Reveal className="github-showcase" data-spotlight>
      <header className="github-profile-bar">
        <div className="github-identity"><span className="github-mark"><Icon name="github" size={22}/></span><div><small>GitHub profile</small><strong>@{person.handle}</strong></div></div>
        <div className={`github-status ${live ? 'live' : ''}`}><i />{loading ? 'Connecting to GitHub' : live ? 'Live GitHub data' : 'Cached project data'}</div>
      </header>
      <div className="github-content">
        <div className="github-story">
          <span className="github-overline">Code · learn · ship</span>
          <h3>Consistency turns curiosity into craft.</h3>
          <p className="github-description">Projects here reflect active learning across full-stack development, systems programming, and useful desktop tools.</p>
          <div className="github-tags"><span>{loading ? '—' : `${data.public_repos} repositories`}</span><span>{loading ? '—' : `${data.followers} followers`}</span><span>{repos.length} recent projects</span></div>
          <a className="github-button" href={data.html_url} target="_blank" rel="noreferrer">Follow the build <Icon name="arrowRight" size={17}/></a>
        </div>
        <div className="github-activity">
          <div className="activity-toolbar"><span className="window-dots"><i/><i/><i/></span><span>github.com/{person.handle}</span><b className="activity-branch">main</b></div>
          <div className="repo-list">{repos.slice(0, 4).map((repo) => <a key={repo.id} href={repo.html_url} target="_blank" rel="noreferrer"><div><span className="repo-icon"><Icon name="code" size={17}/></span><div><strong>{repo.name}</strong><p>{repo.description || 'An open-source project by Kowshik.'}</p></div></div><footer><span><i className={`language-dot ${String(repo.language).toLowerCase()}`} />{repo.language || 'Code'}</span><span>★ {repo.stargazers_count}</span><Icon name="arrowUpRight" size={16}/></footer></a>)}</div>
          <div className="activity-footer"><span><i />Keep learning. Keep shipping.</span><a href={data.html_url} target="_blank" rel="noreferrer">View all repositories</a></div>
        </div>
      </div>
    </Reveal>
  </section>;
}
