import Section from '../components/Section';
import SiteWithContent from '../components/SiteWithContent';
import { sites } from '../data/mockData';
import './SitesScreen.css';

const SitesScreen = () => {
  const followedSites = sites.filter(s => s.isFollowed);
  // For frequent sites, show the first 3 sites (mock behavior - in real app, would be based on access frequency)
  const frequentSites = sites.slice(0, 3);

  return (
    <div className="sites-screen">
      <Section title="Frequent Sites" showMore={false}>
        {frequentSites.map(site => (
          <SiteWithContent key={site.id} site={site} />
        ))}
      </Section>

      <Section title="Followed Sites" showMore={true}>
        {followedSites.map(site => (
          <SiteWithContent key={site.id} site={site} />
        ))}
      </Section>
    </div>
  );
};

export default SitesScreen;
