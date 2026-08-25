import Icon from './Icon';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import useGithubProfile from '../hooks/useGithubProfile';
import { person } from '../data/portfolio';

export default function Github() {
  const { data, repos, loading, live } = useGithubProfile(person.handle);
  return <section id="github" className="content-section section-shell">
    <Reveal><SectionHeading eyebrow="Open source" title={<>Building, learning,<br/>sharing in public.</>} description="GitHub is where experiments become projects and progress stays visible." action={<a className="text-link" href={data.html_url} target="_blank" rel="noreferrer">Explore profile <Icon name="arrowUpRight" size={17}/></a>} /></Reveal>
    <Reveal className="github-shell">
      <header className="github-head">
        <div className="github-identity"><span><Icon name="github" size={24}/></span><div><small>GitHub profile</small><strong>@{person.handle}</strong></div></div>
        <div className={`api-status ${live ? 'live' : ''}`}><i />{loading ? 'Connecting to GitHub' : live ? 'Live GitHub data' : 'Cached project data'}</div>
      </header>
      <div className="github-body">
        <div className="github-overview">
          <span className="mono-label">Code · learn · ship</span>
          <h3>Consistency turns curiosity into craft.</h3>
          <p>Projects here reflect active learning across full-stack development, systems programming, and useful desktop tools.</p>
          <div className="github-stats"><div><strong>{loading ? '—' : String(data.public_repos).padStart(2, '0')}</strong><span>Public repos</span></div><div><strong>{loading ? '—' : String(data.followers).padStart(2, '0')}</strong><span>Followers</span></div><div><strong>{repos.length.toString().padStart(2, '0')}</strong><span>Recent projects</span></div></div>
          <a className="button button-primary" href={data.html_url} target="_blank" rel="noreferrer">Follow the build <Icon name="arrowUpRight"/></a>
        </div>
        <div className="repo-window">
          <div className="browser-bar"><span className="browser-dots"><i/><i/><i/></span><span>github.com/{person.handle}</span><b>main</b></div>
          <div className="repo-list">{repos.slice(0, 4).map((repo) => <a key={repo.id} href={repo.html_url} target="_blank" rel="noreferrer"><div><span className="repo-icon"><Icon name="code" size={17}/></span><div><strong>{repo.name}</strong><p>{repo.description || 'An open-source project by Kowshik.'}</p></div></div><footer><span><i className={`language-dot ${String(repo.language).toLowerCase()}`} />{repo.language || 'Code'}</span><span>★ {repo.stargazers_count}</span><Icon name="arrowUpRight" size={16}/></footer></a>)}</div>
          <div className="repo-window-foot"><span><i />Keep learning. Keep shipping.</span><a href={data.html_url} target="_blank" rel="noreferrer">View all repositories <Icon name="arrowRight" size={15}/></a></div>
        </div>
      </div>
    </Reveal>
  </section>;
}
