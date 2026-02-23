import { useNavigate } from 'react-router-dom';
import './FileCard.css';

const FileCard = ({ file }) => {
  const navigate = useNavigate();

  const getFileIcon = (type) => {
    const icons = {
      docx: '📄',
      pptx: '📊',
      xlsx: '📈',
      pdf: '📕'
    };
    return icons[type] || '📄';
  };

  const handleCardClick = () => {
    // Navigate to file preview
    // Use default siteId and folderId if not provided
    const siteId = file.siteId || 'microsoft';
    const folderId = file.folderId || 'documents';
    navigate(`/preview/${siteId}/${folderId}/${file.id}`);
  };

  return (
    <div className="file-card" onClick={handleCardClick}>
      <div className="file-card-main">
        <div className="file-icon">{getFileIcon(file.type)}</div>
        <div className="file-info">
          <div className="file-title">{file.title}</div>
          <div className="file-meta">
            {file.modified} • {file.owner}
          </div>
          <div className="file-site">{file.site}</div>
        </div>
      </div>
    </div>
  );
};

export default FileCard;
