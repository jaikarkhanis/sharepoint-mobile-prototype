import FileCard from '../components/FileCard';
import Section from '../components/Section';
import { files } from '../data/mockData';
import './FilesScreen.css';

const FilesScreen = () => {
  const recentFiles = files;

  return (
    <div className="files-screen">
      <Section title="Recent files" showMore={false}>
        {recentFiles.map(file => (
          <FileCard key={file.id} file={file} />
        ))}
      </Section>
    </div>
  );
};

export default FilesScreen;
