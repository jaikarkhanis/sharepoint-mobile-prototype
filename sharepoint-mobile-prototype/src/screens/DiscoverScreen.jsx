import Greeting from '../components/Greeting';
import HeroCard from '../components/HeroCard';
import HorizontalScroll from '../components/HorizontalScroll';
import TrendingCard from '../components/TrendingCard';
import SiteWithContent from '../components/SiteWithContent';
import FileCard from '../components/FileCard';
import Section from '../components/Section';
import { sites, files, heroContent, trendingItems } from '../data/mockData';
import './DiscoverScreen.css';

const DiscoverScreen = () => {
  const recentFiles = files.slice(0, 5);
  const recentSites = sites.slice(0, 6);

  return (
    <div className="discover-screen">
      <Greeting />

      <HeroCard content={heroContent} />

      <HorizontalScroll title="">
        {trendingItems.map(item => (
          <TrendingCard key={item.id} item={item} />
        ))}
      </HorizontalScroll>

      <Section title="Recent files" showMore={true}>
        {recentFiles.map(file => (
          <FileCard key={file.id} file={file} />
        ))}
      </Section>

      <Section title="Recent sites" showMore={true}>
        {recentSites.map(site => (
          <SiteWithContent key={site.id} site={site} />
        ))}
      </Section>
    </div>
  );
};

export default DiscoverScreen;
