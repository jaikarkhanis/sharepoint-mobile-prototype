import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './FilePreviewScreen.css';

const FilePreviewScreen = () => {
  const navigate = useNavigate();
  const { siteId, folderId, fileId } = useParams();
  const [activeTab, setActiveTab] = useState('comments');
  const [currentPage, setCurrentPage] = useState(1);

  // Mock file data - would come from mockData.js in real implementation
  const file = {
    id: fileId,
    name: 'IDC FY26 H2 Checkpoint',
    type: 'PPTX',
    size: '7 MB',
    pageCount: 12,
    appName: 'PowerPoint',
    appIcon: '📊',
    comments: [
      {
        id: 1,
        author: 'Rini Panesar',
        authorInitials: 'RP',
        text: '@Jai Karkhanis please add mob planning rows here from the Redmond checkpoint deck',
        timestamp: 'February 10, 2026 at 3:36 PM',
        replyCount: 1
      },
      {
        id: 2,
        author: 'Alex Chen',
        authorInitials: 'AC',
        text: 'Updated the analytics section based on yesterday\'s discussion',
        timestamp: 'February 9, 2026 at 2:15 PM',
        replyCount: 0
      }
    ],
    notes: 'Key points for H2 FY26:\n- Focus on mobile analytics\n- Team alignment on OKRs\n- Resource planning'
  };

  const handleBack = () => {
    navigate(-1);
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < file.pageCount) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handleOpenInApp = () => {
    // In real app, would open native application
    alert(`Opening ${file.name}.${file.type.toLowerCase()} in ${file.appName}`);
  };

  const handleShare = () => {
    // In real app, would open share sheet
    alert('Share functionality');
  };

  const handleMenu = () => {
    // In real app, would open action menu
    alert('More options');
  };

  const handleFeedback = () => {
    alert('Feedback form');
  };

  return (
    <div className="file-preview-screen">
      {/* Header */}
      <div className="preview-header">
        <button className="preview-back-btn" onClick={handleBack}>
          <span>←</span>
        </button>
        <div className="preview-title-section">
          <div className="preview-title">{file.name}</div>
          <div className="preview-subtitle">
            {file.type} - {file.size}
          </div>
        </div>
        <button className="preview-menu-btn" onClick={handleMenu}>
          <span>⋯</span>
        </button>
      </div>

      {/* Document Preview Area */}
      <div className="preview-content-area">
        {/* Page Navigation */}
        <button
          className="preview-nav-btn preview-nav-left"
          onClick={handlePreviousPage}
          disabled={currentPage === 1}
        >
          <span>‹</span>
        </button>

        {/* Document Preview */}
        <div className="preview-document">
          {/* Placeholder for document content */}
          <div className="preview-document-page">
            <div className="preview-placeholder">
              <div className="preview-placeholder-icon">{file.appIcon}</div>
              <div className="preview-placeholder-text">
                Page {currentPage} of {file.pageCount}
              </div>
              <div className="preview-placeholder-filename">{file.name}</div>
            </div>
          </div>
        </div>

        <button
          className="preview-nav-btn preview-nav-right"
          onClick={handleNextPage}
          disabled={currentPage === file.pageCount}
        >
          <span>›</span>
        </button>

        {/* Feedback Button */}
        <button className="preview-feedback-btn" onClick={handleFeedback}>
          <span className="preview-feedback-text">Feedback</span>
        </button>
      </div>

      {/* Tabs and Content */}
      <div className="preview-tabs-section">
        {/* Tabs */}
        <div className="preview-tabs">
          <button
            className={`preview-tab ${activeTab === 'notes' ? 'active' : ''}`}
            onClick={() => setActiveTab('notes')}
          >
            Notes
          </button>
          <button
            className={`preview-tab ${activeTab === 'comments' ? 'active' : ''}`}
            onClick={() => setActiveTab('comments')}
          >
            Comments
          </button>
        </div>

        {/* Tab Content */}
        <div className="preview-tab-content">
          {activeTab === 'notes' && (
            <div className="preview-notes">
              <div className="preview-notes-text">
                {file.notes}
              </div>
            </div>
          )}

          {activeTab === 'comments' && (
            <div className="preview-comments">
              {file.comments.map(comment => (
                <div key={comment.id} className="preview-comment">
                  <div className="preview-comment-avatar">
                    {comment.authorInitials}
                  </div>
                  <div className="preview-comment-content">
                    <div className="preview-comment-author">{comment.author}</div>
                    <div className="preview-comment-text">{comment.text}</div>
                    <div className="preview-comment-footer">
                      <span className="preview-comment-time">{comment.timestamp}</span>
                      {comment.replyCount > 0 && (
                        <span className="preview-comment-replies">
                          {comment.replyCount} {comment.replyCount === 1 ? 'reply' : 'replies'}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="preview-action-bar">
        <button className="preview-open-app-btn" onClick={handleOpenInApp}>
          <span className="preview-app-icon">{file.appIcon}</span>
          <span className="preview-app-text">Edit in {file.appName}</span>
        </button>
        <button className="preview-share-btn" onClick={handleShare}>
          <span>📤</span>
        </button>
      </div>
    </div>
  );
};

export default FilePreviewScreen;
