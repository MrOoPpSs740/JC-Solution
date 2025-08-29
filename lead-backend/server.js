import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import fs from 'fs'
import path from 'path'
import xlsx from 'xlsx'
import { fileURLToPath } from 'url'

dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = process.env.PORT || 4000
const ORIGIN = process.env.ALLOWED_ORIGIN || '*'

app.use(cors({ origin: ORIGIN }))
app.use(express.json({ limit: '1mb' }))

// ---- Data paths ----
const dataDir = path.join(__dirname, 'data')
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir)
const excelPath = path.join(dataDir, 'leads.xlsx')
const servicesJsonPath = path.join(dataDir, 'services.json')

/* ================= Excel helpers ================= */
function readExcelAsJson() {
  if (!fs.existsSync(excelPath)) return { leads: [], statuses: [] }
  const wb = xlsx.readFile(excelPath)
  const sheetLeads = wb.Sheets[wb.SheetNames[0]]
  const sheetStatuses = wb.Sheets[wb.SheetNames[1]]
  const leads = sheetLeads ? xlsx.utils.sheet_to_json(sheetLeads) : []
  const statuses = sheetStatuses ? xlsx.utils.sheet_to_json(sheetStatuses) : []
  return { leads, statuses }
}
function writeExcel(leads, statuses) {
  const wb = xlsx.utils.book_new()
  xlsx.utils.book_append_sheet(wb, xlsx.utils.json_to_sheet(leads), 'Leads')
  xlsx.utils.book_append_sheet(wb, xlsx.utils.json_to_sheet(statuses), 'Statuses')
  xlsx.writeFile(wb, excelPath)
}
function ensureExcelInitialized() {
  if (!fs.existsSync(excelPath)) writeExcel([], [])
}
function appendLeadRow(rowObj) {
  ensureExcelInitialized()
  const { leads, statuses } = readExcelAsJson()
  leads.push(rowObj)
  writeExcel(leads, statuses)
}
function upsertStatus(ticketId, status = 'NEW', notes = '') {
  ensureExcelInitialized()
  const { leads, statuses } = readExcelAsJson()
  const i = statuses.findIndex(s => s.TicketId === ticketId)
  if (i >= 0) {
    statuses[i].Status = status
    statuses[i].Notes = notes
    statuses[i].UpdatedAt = new Date().toISOString()
  } else {
    statuses.push({ TicketId: ticketId, Status: status, Notes: notes, UpdatedAt: new Date().toISOString() })
  }
  writeExcel(leads, statuses)
}
function getMergedLeads() {
  const { leads, statuses } = readExcelAsJson()
  const map = new Map(statuses.map(s => [s.TicketId, s]))
  return leads.map(l => {
    const st = map.get(l.TicketId)
    return { ...l, Status: st?.Status || 'NEW', Notes: st?.Notes || '', StatusUpdatedAt: st?.UpdatedAt || '' }
  })
}

/* ================= Services API (reads data/services.json) ================= */
function readServices() {
  try {
    if (!fs.existsSync(servicesJsonPath)) return []
    const raw = fs.readFileSync(servicesJsonPath, 'utf-8')
    return JSON.parse(raw)
  } catch (e) {
    console.error('Failed to read services.json:', e)
    return []
  }
}
app.get('/api/services', (req, res) => res.json(readServices()))
app.get('/api/services/:slug', (req, res) => {
  const item = readServices().find(s => s.slug === req.params.slug)
  if (!item) return res.status(404).json({ error: 'Not found' })
  res.json(item)
})

/* ================= Simple Admin Key auth ================= */
function adminAuth(req, res, next) {
  const provided =
    req.header('x-admin-key') ||
    req.query.key ||
    req.body?.key || ''
  const expected = process.env.ADMIN_KEY
  if (!expected || provided !== expected) {
    return res.status(401).json({ error: 'Unauthorized' })
  }
  next()
}

/* ================= Routes ================= */
// Contact form submit -> Excel save -> Admin me dikhe
app.post('/api/lead', async (req, res) => {
  try {
    const { name, phone, email, city, message, service } = req.body || {}
    if (!name || !phone || !service) {
      return res.status(400).json({ error: 'name, phone, service are required' })
    }
    const ts = new Date()
    const ticketId = 'L' + ts.getTime().toString().slice(-8)

    const row = {
      Timestamp: ts.toISOString(),
      TicketId: ticketId,
      Name: name,
      Phone: phone,
      Email: email || '',
      City: city || '',
      Service: service,
      Message: message || ''
    }

    appendLeadRow(row)
    upsertStatus(ticketId, 'NEW', '') // default status NEW

    return res.json({ ok: true, ticketId })
  } catch (err) {
    console.error('Lead error:', err)
    return res.status(500).json({ error: 'Internal Server Error' })
  }
})

// Admin list (search/status/pagination)
app.get('/api/leads', adminAuth, (req, res) => {
  const { q = '', status = '', page = '1', limit = '20' } = req.query
  const all = getMergedLeads()
  const Q = q.toString().toLowerCase()

  const filtered = all
    .filter(row => {
      const hay = `${row.TicketId} ${row.Name} ${row.Phone} ${row.Email} ${row.City} ${row.Service} ${row.Message}`.toLowerCase()
      const okSearch = Q ? hay.includes(Q) : true
      const okStatus = status ? (row.Status || 'NEW') === status : true
      return okSearch && okStatus
    })
    .sort((a, b) => new Date(b.Timestamp) - new Date(a.Timestamp))

  const p = parseInt(page, 10) || 1
  const l = parseInt(limit, 10) || 20
  const start = (p - 1) * l
  res.json({ items: filtered.slice(start, start + l), total: filtered.length, page: p, limit: l })
})

// Lead status/notes update
app.patch('/api/leads/:ticketId', adminAuth, (req, res) => {
  const { ticketId } = req.params
  const { status = 'NEW', notes = '' } = req.body || {}
  upsertStatus(ticketId, status, notes)
  res.json({ ok: true })
})

// Export CSV
app.get('/api/leads/export/csv', adminAuth, (req, res) => {
  const rows = getMergedLeads()
  const headers = ['Timestamp','TicketId','Name','Phone','Email','City','Service','Message','Status','Notes','StatusUpdatedAt']
  const csv = [
    headers.join(','),
    ...rows.map(r => headers.map(h => {
      const v = r[h] ?? ''
      const s = String(v).replace(/"/g,'""')
      return /[",\n]/.test(s) ? `"${s}"` : s
    }).join(','))
  ].join('\n')

  res.setHeader('Content-Type', 'text/csv')
  res.setHeader('Content-Disposition', 'attachment; filename="leads.csv"')
  res.send(csv)
})

app.get('/', (req, res) => res.send('Lead backend running'))
app.listen(PORT, () => console.log(`Lead backend on http://localhost:${PORT}`))
