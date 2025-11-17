import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './UploadForm.css'

function UploadForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    class: '8',
    subject: 'Science',
    bookName: 'Curiosity',
    chapter: 'Exploring the Investigative World of Science',
    language: 'English',
    year: '2025',
    source: 'CBSE',
    publisher: 'NAN',
    dateOfPublish: '10-09-2025',
    period: 'NAN',
    pathPDF: '/users/rajendraguptal/Documents/RKG-General/Guru-Mitra-Aashish-KT/NCERT Books/NCERT-New books/Class VIII NCERT New Books/Class8/Class-8th_English_Medium/Curiosity/hecul01.pdf'
  })

  const [dragActive, setDragActive] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      // Handle file upload logic here
      console.log('File dropped:', e.dataTransfer.files[0])
    }
  }

  const handleFileSelect = () => {
    // Handle file selection logic here
    console.log('File selection clicked')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    navigate('/review')
  }

  return (
    <section className="upload-form-section">
      <h1 className="form-title">Upload New File</h1>
      
      <form className="upload-form" onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="class">Class</label>
            <select
              id="class"
              name="class"
              value={formData.class}
              onChange={handleInputChange}
            >
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
              <option value="11">11</option>
              <option value="12">12</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject Name</label>
            <select
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleInputChange}
            >
              <option value="Science">Science</option>
              <option value="Mathematics">Mathematics</option>
              <option value="English">English</option>
              <option value="Social Science">Social Science</option>
              <option value="Hindi">Hindi</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="bookName">Book Name</label>
            <select
              id="bookName"
              name="bookName"
              value={formData.bookName}
              onChange={handleInputChange}
            >
              <option value="Curiosity">Curiosity</option>
              <option value="Textbook">Textbook</option>
              <option value="Workbook">Workbook</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="chapter">Chapter/Topic</label>
            <select
              id="chapter"
              name="chapter"
              value={formData.chapter}
              onChange={handleInputChange}
            >
              <option value="Exploring the Investigative World of Science">Exploring the Investigative World of Science</option>
              <option value="Chapter 1">Chapter 1</option>
              <option value="Chapter 2">Chapter 2</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="language">Language</label>
            <select
              id="language"
              name="language"
              value={formData.language}
              onChange={handleInputChange}
            >
              <option value="English">English</option>
              <option value="Hindi">Hindi</option>
              <option value="Regional">Regional</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="year">Year</label>
            <select
              id="year"
              name="year"
              value={formData.year}
              onChange={handleInputChange}
            >
              <option value="2025">2025</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="source">Source</label>
            <select
              id="source"
              name="source"
              value={formData.source}
              onChange={handleInputChange}
            >
              <option value="CBSE">CBSE</option>
              <option value="NCERT">NCERT</option>
              <option value="State Board">State Board</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="publisher">Publisher</label>
            <select
              id="publisher"
              name="publisher"
              value={formData.publisher}
              onChange={handleInputChange}
            >
              <option value="NAN">NAN</option>
              <option value="NCERT">NCERT</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="dateOfPublish">Date of Publish</label>
            <input
              type="date"
              id="dateOfPublish"
              name="dateOfPublish"
              value={formData.dateOfPublish}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="period">Period</label>
            <select
              id="period"
              name="period"
              value={formData.period}
              onChange={handleInputChange}
            >
              <option value="NAN">NAN</option>
              <option value="Term 1">Term 1</option>
              <option value="Term 2">Term 2</option>
            </select>
          </div>
        </div>

        <div className="form-group full-width">
          <label htmlFor="pathPDF">Path PDF</label>
          <select
            id="pathPDF"
            name="pathPDF"
            value={formData.pathPDF}
            onChange={handleInputChange}
          >
            <option value="/users/rajendraguptal/Documents/RKG-General/Guru-Mitra-Aashish-KT/NCERT Books/NCERT-New books/Class VIII NCERT New Books/Class8/Class-8th_English_Medium/Curiosity/hecul01.pdf">
              /users/rajendraguptal/Documents/RKG-General/Guru-Mitra-Aashish-KT/NCERT Books/NCERT-New books/Class VIII NCERT New Books/Class8/Class-8th_English_Medium/Curiosity/hecul01.pdf
            </option>
          </select>
        </div>

        <div className={`file-upload-area ${dragActive ? 'drag-active' : ''}`}
             onDragEnter={handleDrag}
             onDragLeave={handleDrag}
             onDragOver={handleDrag}
             onDrop={handleDrop}>
          <div className="upload-content">
            <svg className="upload-icon" width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.89 22 5.99 22H18C19.1 22 20 21.1 20 20V8L14 2ZM18 20H6V4H13V9H18V20Z" fill="currentColor"/>
            </svg>
            <h3>Drag and drop a file here, or click to select a file</h3>
            <p>PDF only. Max file size: 50MB</p>
            <button type="button" className="select-file-btn" onClick={handleFileSelect}>
              Select File
            </button>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="submit-btn">
            Submit
          </button>
        </div>
      </form>
    </section>
  )
}

export default UploadForm
