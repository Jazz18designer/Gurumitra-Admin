import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'
import './Review.css';

const Review = () => {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState('');
  const [reviewCategory, setReviewCategory] = useState('');
  const [videoLink, setVideoLink] = useState('');
  const [content, setContent] = useState('');

  const handleApprove = () => {
    // Handle approve logic here
    console.log('Content approved');
    // navigate to Sync page and pass file info
    if (selectedFile) {
      navigate('/sync', { state: { file: selectedFile } })
    } else {
      navigate('/sync')
    }
  };

  return (
    <div className="review-container">
      <h2>Review</h2>
      
      <div className="review-form">
        <div className="form-group">
          <label>File</label>
          <select 
            value={selectedFile} 
            onChange={(e) => setSelectedFile(e.target.value)}
            className="form-control"
          >
            <option value="">Select File</option>
            <option value="Class-8th_English_Medium/Curiosity/hecu101.pdf">Class-8th_English_Medium/Curiosity/hecu101.pdf</option>
          </select>
        </div>

        <div className="form-group">
          <label>Review Category</label>
          <select 
            value={reviewCategory}
            onChange={(e) => setReviewCategory(e.target.value)}
            className="form-control"
          >
            <option value="">Select Category</option>
            <option value="Assignment">Assignment</option>
            <option value="Homework">Homework</option>
            <option value="Test">Test</option>
          </select>
        </div>

        <div className="content-section">
          <h3>Content Preview and Editing</h3>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="content-area"
            placeholder="Content goes here..."
          />
        </div>

        <div className="video-section">
          <h3>Video Link</h3>
          {/* <button className="add-video-btn">+ Add Video Link</button> */}
          <input
            type="text"
            value={videoLink}
            onChange={(e) => setVideoLink(e.target.value)}
            className="form-control"
            placeholder="Enter video link"
          />
          
        </div>

        <button className="approve-btn" onClick={handleApprove}>
          Approve
        </button>
      </div>
    </div>
  );
};

export default Review;