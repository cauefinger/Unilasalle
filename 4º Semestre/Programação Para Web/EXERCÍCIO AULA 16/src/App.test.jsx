import { act, cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App.jsx'
import { createReservation, loadCatalog } from './lib/api.js'

vi.mock('./lib/api.js', () => ({
  loadCatalog: vi.fn().mockResolvedValue({
    equipamentos: [{ id: 1, nome: 'Projetor A', patrimonio: 'PAT-001', disponivel: true }],
    reservas: [{ id: 8, equipamento_id: 1, equipamento_nome: 'Projetor A', solicitante: 'Lia', inicio: '2026-11-20 09:00:00', fim: '2026-11-20 10:00:00', status: 'confirmada' }]
  }),
  createReservation: vi.fn().mockResolvedValue({ reserva: { id: 9 } })
}))

afterEach(() => { cleanup(); vi.clearAllMocks() })

describe('App', () => {
  it('lists equipment and reservations loaded from the API', async () => {
    render(<App />)
    expect(await screen.findByRole('heading', { name: 'Projetor A' })).toBeInTheDocument()
    expect(screen.getByText(/Lia/)).toBeInTheDocument()
  })

  it('submits a reservation after filling the required fields', async () => {
    const user = userEvent.setup()
    render(<App />)
    await screen.findByRole('heading', { name: 'Projetor A' })
    await user.selectOptions(screen.getByLabelText('Equipamento'), '1')
    await user.type(screen.getByLabelText('Solicitante'), 'Bia')
    await user.type(screen.getByLabelText('Início'), '2026-11-20T12:00')
    await user.type(screen.getByLabelText('Fim'), '2026-11-20T13:00')
    await user.type(screen.getByLabelText('Chave da API'), 'teste')
    await user.click(screen.getByRole('button', { name: 'Criar reserva' }))
    expect(await screen.findByRole('status')).toHaveTextContent('Reserva criada')
    expect(createReservation).toHaveBeenCalledWith({
      equipamento_id: 1,
      solicitante: 'Bia',
      inicio: '2026-11-20 12:00:00',
      fim: '2026-11-20 13:00:00'
    }, 'teste')
  })

  it('shows an accessible error when initial loading fails', async () => {
    loadCatalog.mockRejectedValueOnce(new Error('Falha HTTP 500'))
    render(<App />)
    expect(await screen.findByRole('alert')).toHaveTextContent('Falha HTTP 500')
  })

  it('queries again and updates the list when "Confirmada" is selected', async () => {
    const user = userEvent.setup()
    render(<App />)
    await screen.findByText(/Lia/)
    loadCatalog.mockResolvedValueOnce({
      equipamentos: [{ id: 1, nome: 'Projetor A', patrimonio: 'PAT-001', disponivel: true }],
      reservas: [{ id: 12, equipamento_id: 1, equipamento_nome: 'Projetor A', solicitante: 'Rui', inicio: '2026-11-21 09:00:00', fim: '2026-11-21 10:00:00', status: 'confirmada' }]
    })
    await user.selectOptions(screen.getByLabelText('Filtrar por status'), 'Confirmada')
    expect(loadCatalog).toHaveBeenLastCalledWith('confirmada')
    expect(await screen.findByText(/Rui/)).toBeInTheDocument()
    expect(screen.queryByText(/Lia/)).not.toBeInTheDocument()
  })

  it('goes back to the unfiltered query when "Todas" is selected', async () => {
    const user = userEvent.setup()
    render(<App />)
    await screen.findByText(/Lia/)
    await user.selectOptions(screen.getByLabelText('Filtrar por status'), 'Pendente')
    await user.selectOptions(screen.getByLabelText('Filtrar por status'), 'Todas')
    expect(loadCatalog).toHaveBeenLastCalledWith('')
  })

  it('shows loading instead of the previous list while a filtered query is pending', async () => {
    const user = userEvent.setup()
    render(<App />)
    await screen.findByText(/Lia/)
    loadCatalog.mockReturnValueOnce(new Promise(() => {}))
    await user.selectOptions(screen.getByLabelText('Filtrar por status'), 'Pendente')
    expect(screen.getByText('Carregando…')).toBeInTheDocument()
    expect(screen.queryByText(/Lia/)).not.toBeInTheDocument()
    expect(screen.queryByText(/Nenhuma reserva/)).not.toBeInTheDocument()
  })

  it('explains that no reservation has the selected status', async () => {
    const user = userEvent.setup()
    render(<App />)
    await screen.findByText(/Lia/)
    loadCatalog.mockResolvedValueOnce({ equipamentos: [], reservas: [] })
    await user.selectOptions(screen.getByLabelText('Filtrar por status'), 'Cancelada')
    expect(await screen.findByText('Nenhuma reserva com esse status.')).toBeInTheDocument()
  })

  it('shows the error of a failed filtered query without keeping the previous list', async () => {
    const user = userEvent.setup()
    render(<App />)
    await screen.findByText(/Lia/)
    loadCatalog.mockRejectedValueOnce(new Error('Falha HTTP 500'))
    await user.selectOptions(screen.getByLabelText('Filtrar por status'), 'Pendente')
    expect(await screen.findByRole('alert')).toHaveTextContent('Falha HTTP 500')
    expect(screen.queryByText(/Lia/)).not.toBeInTheDocument()
    expect(screen.queryByText(/Nenhuma reserva/)).not.toBeInTheDocument()
  })

  it('ignores a slow response from a filter that is no longer selected', async () => {
    const reservation = (id, solicitante) => ({ id, equipamento_id: 1, equipamento_nome: 'Projetor A', solicitante, inicio: '2026-11-22 09:00:00', fim: '2026-11-22 10:00:00', status: 'confirmada' })
    const user = userEvent.setup()
    render(<App />)
    await screen.findByText(/Lia/)
    let answerSlowQuery
    loadCatalog.mockReturnValueOnce(new Promise((resolve) => { answerSlowQuery = resolve }))
    loadCatalog.mockResolvedValueOnce({ equipamentos: [], reservas: [reservation(21, 'Nina')] })
    await user.selectOptions(screen.getByLabelText('Filtrar por status'), 'Pendente')
    await user.selectOptions(screen.getByLabelText('Filtrar por status'), 'Confirmada')
    await screen.findByText(/Nina/)
    await act(async () => { answerSlowQuery({ equipamentos: [], reservas: [reservation(22, 'Otto')] }) })
    expect(screen.queryByText(/Otto/)).not.toBeInTheDocument()
    expect(screen.getByText(/Nina/)).toBeInTheDocument()
  })

  it('shows an accessible error when reservation creation fails', async () => {
    createReservation.mockRejectedValueOnce(new Error('Período indisponível'))
    const user = userEvent.setup()
    render(<App />)
    await screen.findByRole('heading', { name: 'Projetor A' })
    await user.selectOptions(screen.getByLabelText('Equipamento'), '1')
    await user.type(screen.getByLabelText('Solicitante'), 'Bia')
    await user.type(screen.getByLabelText('Início'), '2026-11-20T12:00')
    await user.type(screen.getByLabelText('Fim'), '2026-11-20T13:00')
    await user.type(screen.getByLabelText('Chave da API'), 'teste')
    await user.click(screen.getByRole('button', { name: 'Criar reserva' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Período indisponível')
  })
})
