import { useState } from 'react';
import { useGithub } from '../github/GithubProvider';
import { useHackerRank } from '../hackerrank/HackerRankProvider';
import GithubActivity from '../github/components/GithubActivity';
import { HackerRankSection } from '../hackerrank/components';
import { StackOverflowPanel } from '../stackoverflow/components';
import './ProfileSwitcher.css';

export default function ProfileSwitcher() {
  const [activeTab, setActiveTab] = useState('github');
  const github = useGithub();
  const _hackerrank = useHackerRank();

  return (
    <section id="profiles" className="profile-switcher reveal active">
      <h2 className="section-heading reveal">Profiles</h2>
      <div className="profile-switcher-tabs" role="tablist" aria-label="Profile platforms">
        <button
          role="tab"
          aria-selected={activeTab === 'github'}
          aria-controls="github-panel"
          id="github-tab"
          className={`profile-switcher-tab ${activeTab === 'github' ? 'active' : ''}`}
          onClick={() => setActiveTab('github')}
        >
          <i className="fab fa-github"></i>
          <span>GitHub</span>
        </button>
        <button
          role="tab"
          aria-selected={activeTab === 'hackerrank'}
          aria-controls="hackerrank-panel"
          id="hackerrank-tab"
          className={`profile-switcher-tab ${activeTab === 'hackerrank' ? 'active' : ''}`}
          onClick={() => setActiveTab('hackerrank')}
        >
          <i className="fab fa-hackerrank"></i>
          <span>HackerRank</span>
        </button>
        <button
          role="tab"
          aria-selected={activeTab === 'stackoverflow'}
          aria-controls="stackoverflow-panel"
          id="stackoverflow-tab"
          className={`profile-switcher-tab ${activeTab === 'stackoverflow' ? 'active' : ''}`}
          onClick={() => setActiveTab('stackoverflow')}
        >
          <i className="fab fa-stack-overflow"></i>
          <span>Stack Overflow</span>
        </button>
      </div>

      <div className="profile-switcher-panels">
        <div
          role="tabpanel"
          id="github-panel"
          aria-labelledby="github-tab"
          hidden={activeTab !== 'github'}
          className="profile-panel"
        >
          <GithubActivity github={{ data: github.data, loading: github.loading, error: github.error }} />
        </div>

        <div
          role="tabpanel"
          id="hackerrank-panel"
          aria-labelledby="hackerrank-tab"
          hidden={activeTab !== 'hackerrank'}
          className="profile-panel"
        >
          <HackerRankSection />
        </div>

        <div
          role="tabpanel"
          id="stackoverflow-panel"
          aria-labelledby="stackoverflow-tab"
          hidden={activeTab !== 'stackoverflow'}
          className="profile-panel"
        >
          <StackOverflowPanel />
        </div>
      </div>
    </section>
  );
}