import React from 'react'
import UploadForm from './UploadForm'
import PreviousUploads from './PreviousUploads'
import './MainContent.css'

function MainContent() {
  return (
    <main className="main-content">
      <div className="content-container">
        <UploadForm />
        <PreviousUploads />
      </div>
    </main>
  )
}

export default MainContent