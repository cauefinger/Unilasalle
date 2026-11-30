const OPTIONS = [
  { value: '', label: 'Todas' },
  { value: 'pendente', label: 'Pendente' },
  { value: 'confirmada', label: 'Confirmada' },
  { value: 'cancelada', label: 'Cancelada' }
]

export default function StatusFilter({ value, onChange }) {
  return <label className="status-filter">Filtrar por status
    <select value={value} onChange={(event) => onChange(event.target.value)}>
      {OPTIONS.map((option) => <option value={option.value} key={option.value}>{option.label}</option>)}
    </select>
  </label>
}
