import { useState, useRef, useEffect } from 'react';
import { useGithub } from '../github/GithubProvider';
import { useHackerRank } from '../hackerrank/HackerRankProvider';
import { useDockerHub } from '../dockerhub/DockerHubProvider';
import GithubActivity from '../github/components/GithubActivity';
import { HackerRankSection } from '../hackerrank/components';
import { StackOverflowPanel } from '../stackoverflow/components';
import { DockerHubSection } from '../dockerhub/components';
import CoursesPanel from '../courses/components/CoursesPanel';
import { useReveal } from '../../hooks/useReveal';
import { scheduleRefresh } from '../../animations/gsap';
import './ProfileSwitcher.css';

export default function ProfileSwitcher() {
  const [activeTab, setActiveTab] = useState('github');
  const tabsRef = useRef(null);
  const github = useGithub();
  const _hackerrank = useHackerRank();
  const _dockerhub = useDockerHub();

  // Reveal for section heading and tabs
  const profilesRef = useReveal({ selector: '[data-reveal]', stagger: 0.06 });

  const tabs = ['github', 'hackerrank', 'stackoverflow', 'dockerhub', 'courses'];
  const tabLabels = {
    github: 'GitHub',
    hackerrank: 'HackerRank',
    stackoverflow: 'Stack Overflow',
    dockerhub: 'Docker Hub',
    courses: 'Courses',
  };
  const tabIcons = {
    github: 'fab fa-github',
    hackerrank: 'fab fa-hackerrank',
    stackoverflow: 'fab fa-stack-overflow',
    dockerhub: 'fab fa-docker',
    courses: 'fas fa-graduation-cap',
  };

  // Scroll active tab into view on narrow screens
  useEffect(() => {
    if (tabsRef.current) {
      const activeTabEl = tabsRef.current.querySelector(`[data-tab="${activeTab}"]`);
      if (activeTabEl) {
        activeTabEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    }
  }, [activeTab]);

  // Keyboard navigation for tabs
  const handleKeyDown = (e) => {
    const currentIndex = tabs.indexOf(activeTab);
    let newIndex = currentIndex;
    if (e.key === 'ArrowRight') {
      newIndex = (currentIndex + 1) % tabs.length;
    } else if (e.key === 'ArrowLeft') {
      newIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    } else if (e.key === 'Home') {
      newIndex = 0;
    } else if (e.key === 'End') {
      newIndex = tabs.length - 1;
    } else {
      return;
    }
    e.preventDefault();
    setActiveTab(tabs[newIndex]);
  };

  // Refresh ScrollTrigger when tab changes (panel content height changes)
  useEffect(() => {
    scheduleRefresh();
  }, [activeTab]);

  return (
    <section id="profiles" className="profile-switcher" ref={profilesRef}>
      <h2 className="section-heading" data-reveal>Profiles</h2>
      <div className="profile-switcher-tabs" role="tablist" aria-label="Profile platforms" ref={tabsRef} onKeyDown={handleKeyDown} data-reveal>
        {tabs.map((tab) => (
          <button
            key={tab}
            role="tab"
            data-tab={tab}
            aria-selected={activeTab === tab}
            aria-controls={`${tab}-panel`}
            id={`${tab}-tab`}
            className={`profile-switcher-tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
            tabIndex={activeTab === tab ? 0 : -1}
          >
            <i className={tabIcons[tab]}></i>
            <span>{tabLabels[tab]}</span>
          </button>
        ))}
      </div>

      <div className="profile-switcher-panels" data-reveal>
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

        <div
          role="tabpanel"
          id="dockerhub-panel"
          aria-labelledby="dockerhub-tab"
          hidden={activeTab !== 'dockerhub'}
          className="profile-panel"
        >
          <DockerHubSection />
        </div>

        <div
          role="tabpanel"
          id="courses-panel"
          aria-labelledby="courses-tab"
          hidden={activeTab !== 'courses'}
          className="profile-panel"
        >
          <CoursesPanel />
        </div>
      </div>
    </section>
  );
}