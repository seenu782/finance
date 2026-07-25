import React, { useState } from 'react'
import * as api from '../api/services'
import MonthYearPicker from '../components/MonthYearPicker.jsx'

export default function Export() {
  const now = new Date()
  const [period, setPeriod] = useState({ month: now.getMonth() + 1, year: now.getFullYear() })
  const [error, setError] = useState('')
  const [downloading, setDownloading] = useState('')

  const handleExport = async (format) => {
    setError('')
    setDownloading(format)
    try {
      const res = format === 'csv'
        ? await api.exportCsv(period.month, period.year)
        : await api.exportPdf(period.month, period.year)

      const mimeType = format === 'csv' ? 'text/csv' : 'application/pdf'
      const filename = `expense-report-${period.year}-${String(period.month).padStart(2, '0')}.${format}`
      api.downloadBlob(new Blob([res.data], { type: mimeType }), filename)
    } catch {
      setError(`Failed to export ${format.toUpperCase()} report`)
    } finally {
      setDownloading('')
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Export Reports</h1>

      {error && <div className="bg-red-50 text-red-600 text-sm px-3 py-2 rounded-md mb-4">{error}</div>}

      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <p className="text-sm text-slate-600 mb-4">
          Choose a month and download your income &amp; expense report as a CSV spreadsheet or a formatted PDF document.
        </p>

        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-700 mb-2">Report period</label>
          <MonthYearPicker month={period.month} year={period.year} onChange={setPeriod} />
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => handleExport('csv')}
            disabled={downloading === 'csv'}
            className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-4 py-2.5 rounded-md disabled:opacity-60"
          >
            {downloading === 'csv' ? 'Downloading...' : '⬇ Download CSV'}
          </button>
          <button
            onClick={() => handleExport('pdf')}
            disabled={downloading === 'pdf'}
            className="flex-1 bg-red-600 hover:bg-red-700 text-white text-sm font-medium px-4 py-2.5 rounded-md disabled:opacity-60"
          >
            {downloading === 'pdf' ? 'Downloading...' : '⬇ Download PDF'}
          </button>
        </div>
      </div>
    </div>
  )
}
