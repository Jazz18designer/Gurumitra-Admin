import React from 'react'
import './PreviousUploads.css'

function PreviousUploads() {
  const uploads = [
    {
      fileName: 'Chapter1.pdf',
      status: 'Pending',
      statusColor: 'red',
      upload: '10/10/24 10:00 AM',
      review: '-',
      sync: '-'
    },
    {
      fileName: 'Chapter2.pdf',
      status: 'Processing',
      statusColor: 'yellow',
      upload: '10/10/24 10:00 AM',
      review: '10/10/24 11:30 AM',
      sync: '-'
    },
    {
      fileName: 'Chapter3.pdf',
      status: 'Done',
      statusColor: 'green',
      upload: '10/10/24 10:00 AM',
      review: '10/10/24 12:30 PM',
      sync: '10/10/24 01:00 AM'
    },
    {
      fileName: 'Chapter4.pdf',
      status: 'Pending',
      statusColor: 'red',
      upload: '10/10/24 10:00 AM',
      review: '-',
      sync: '-'
    }
  ]

  const getStatusClass = (color) => {
    return `status-${color}`
  }

  return (
    <section className="previous-uploads-section">
      <h2 className="section-title">Previous Uploads</h2>
      
      <div className="table-container">
        <table className="uploads-table">
          <thead>
            <tr>
              <th>File Name</th>
              <th>Status</th>
              <th>Upload</th>
              <th>Review</th>
              <th>Sync</th>
            </tr>
          </thead>
          <tbody>
            {uploads.map((upload, index) => (
              <tr key={index}>
                <td className="file-name">{upload.fileName}</td>
                <td>
                  <span className={`status-badge ${getStatusClass(upload.statusColor)}`}>
                    {upload.status}
                  </span>
                </td>
                <td className="date-cell">{upload.upload}</td>
                <td className="date-cell">{upload.review}</td>
                <td className="date-cell">{upload.sync}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default PreviousUploads
