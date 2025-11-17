import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import './Sync.css'

const Sync = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const data = location.state || {}
  const fileName = data.file || 'Class-8th_English_Medium/Curiosity/hecu101.pdf'

  const handleYes = () => {
    // Placeholder: call API to sync file
    // For now just navigate back or show a toast
    console.log('Sync confirmed for', fileName)
    // You might want to navigate back to content list or show success message
    navigate('/')
  }

  const handleNo = () => {
    navigate(-1)
  }

  return (
    <div className="sync-container">
      <h2>Sync File</h2>

      <div className="file-summary">
        <h3>File Summary</h3>
        <table className="summary-table">
          <tbody>
            <tr>
              <td className="label">File Name</td>
              <td>{fileName}</td>
            </tr>
            <tr>
              <td className="label">Meta Data</td>
              <td>Author : Aakash Sharma, Date : 2024-01-15, 12:30 PM</td>
            </tr>
            <tr>
              <td className="label">Status</td>
              <td>Reviewed</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="sync-confirm">
        <h4>Sync Confirmation</h4>
        <p>Do you want to proceed with syncing this file to database?</p>
        <div className="confirm-actions">
          <button className="btn-yes" onClick={handleYes}>Yes</button>
          <button className="btn-no" onClick={handleNo}>No</button>
        </div>
      </div>

      <div className="sync-history">
        <h3>Sync History</h3>
        <table className="history-table">
          <thead>
            <tr>
              <th>File Name</th>
              <th>Status</th>
              <th>Sync Date</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Chapter1.pdf</td>
              <td className="synced">Synced</td>
              <td>16/09/24 12:30 PM</td>
            </tr>
            <tr>
              <td>Chapter2.pdf</td>
              <td className="synced">Synced</td>
              <td>15/09/24 12:30 PM</td>
            </tr>
            <tr>
              <td>Chapter3.pdf</td>
              <td className="synced">Synced</td>
              <td>11/09/24 01:00 AM</td>
            </tr>
            <tr>
              <td>Chapter4.pdf</td>
              <td className="synced">Synced</td>
              <td>06/09/24 12:30 PM</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Sync
