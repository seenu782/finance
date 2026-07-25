import React from 'react'

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
]

export default function MonthYearPicker({ month, year, onChange }) {
  const years = []
  const currentYear = new Date().getFullYear()
  for (let y = currentYear - 3; y <= currentYear + 1; y++) years.push(y)

  return (
    <div className="flex gap-2">
      <select
        value={month}
        onChange={(e) => onChange({ month: Number(e.target.value), year })}
        className="border border-slate-300 rounded-md px-3 py-1.5 text-sm bg-white"
      >
        {MONTHS.map((name, idx) => (
          <option key={name} value={idx + 1}>{name}</option>
        ))}
      </select>
      <select
        value={year}
        onChange={(e) => onChange({ month, year: Number(e.target.value) })}
        className="border border-slate-300 rounded-md px-3 py-1.5 text-sm bg-white"
      >
        {years.map((y) => (
          <option key={y} value={y}>{y}</option>
        ))}
      </select>
    </div>
  )
}
