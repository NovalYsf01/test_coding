const REPORTS_ENDPOINT = "/api/reports/audit"

const tableBody = document.querySelector("[data-report-table]")
const errorBox = document.querySelector("[data-error]")
const searchInput = document.querySelector("[data-search]")
const totalReport = document.querySelector("[data-total-report]")
const summaryTotal = document.querySelector('[data-summary="total"]')
const summaryHigh = document.querySelector('[data-summary="high"]')
const summaryWaiting = document.querySelector('[data-summary="waiting"]')
const summaryDone = document.querySelector('[data-summary="done"]')
const summaryTotalDetail = document.querySelector('[data-summary-detail="total"]')

let reports = []

async function fetchReports() {
  const response = await fetch(REPORTS_ENDPOINT)

  if (!response.ok) {
    throw new Error("Fetch data error")
  }

  return response.json()
}

function buildSummaries(items) {
  const areas = new Set(items.map((report) => report.area))

  return {
    total: items.length,
    areaCount: areas.size,
    high: items.filter((report) => report.priority === "Tinggi").length,
    waiting: items.filter((report) => report.stage === "Verifikasi bukti").length,
    done: items.filter((report) => report.stage === "Selesai").length,
  }
}

function renderSummary(items) {
  const summary = buildSummaries(items)

  totalReport.textContent = String(summary.total)
  summaryTotal.textContent = String(summary.total)
  summaryHigh.textContent = String(summary.high)
  summaryWaiting.textContent = String(summary.waiting)
  summaryDone.textContent = String(summary.done)
  summaryTotalDetail.textContent = `Masuk dari ${summary.areaCount} area operasional`
}

function getReportSearchText(report) {
  return [
    report.id,
    report.area,
    report.location,
    report.inspector,
    report.category,
    report.finding,
    report.priority,
    report.stage,
    report.owner,
    report.dueDate,
    report.impact,
  ]
    .join(" ")
    .toLowerCase()
}

function getVisibleReports() {
  const keyword = searchInput.value.trim().toUpperCase()

  if (!keyword) {
    return reports
  }

  return reports.filter((report) => getReportSearchText(report).includes(keyword))
}

function getPriorityClass(priority) {
  if (priority === "Tinggi") return "priority-high"
  if (priority === "Sedang") return "priority-medium"
  return "priority-low"
}

function renderTable(items) {
  if (items.length === 0) {
    tableBody.innerHTML = '<tr><td colspan="8" class="muted-row">Tidak ada laporan.</td></tr>'
    return
  }

  tableBody.innerHTML = items
    .map(
      (report) => `
        <tr>
          <td>
            <a class="audit-id" href="#">${report.id} ↗</a>
            <span class="subtext">${report.submittedAt}</span>
          </td>
          <td>
            <strong>${report.area}</strong>
            <span class="subtext">${report.location}</span>
          </td>
          <td>
            <strong>${report.category}</strong>
            <span class="subtext">${report.finding}</span>
          </td>
          <td><span class="${getPriorityClass(report.priority)}">${report.priority}</span></td>
          <td><span class="badge ${report.stageTone}">${report.stage}</span></td>
          <td>
            <strong>${report.owner}</strong>
            <span class="subtext">PIC: ${report.inspector}</span>
          </td>
          <td>${report.dueDate}</td>
          <td><strong>${report.impact}</strong></td>
        </tr>
      `,
    )
    .join("")
}

async function initializeDashboard() {
  try {
    reports = await fetchReports()
    renderSummary(reports)
    renderTable(getVisibleReports())
  } catch (error) {
    const message = error instanceof Error ? error.message : "Fetch data error"
    errorBox.textContent = message
    errorBox.hidden = false
    tableBody.innerHTML = `<tr><td colspan="8" class="muted-row">${message}</td></tr>`
    totalReport.textContent = "-"
  }
}

searchInput.addEventListener("input", () => {
  renderTable(getVisibleReports())
})

initializeDashboard()
