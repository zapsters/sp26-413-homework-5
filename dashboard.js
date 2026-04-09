// ============================================================
// THE METRO REPORT — Analytics Dashboard
// dashboard.js  |  Assignment 5  |  Spring 2026
// ============================================================
//
//
//
//
// HOW THIS FILE IS ORGANISED
// ─────────────────────────────────────────────────────────────
//  STEP 1 — Load the CSV using PapaParse              (given)
//  STEP 2 — Calculate KPIs and inject into HTML       (TODO)
//  STEP 3A — Draw the Bar Chart                       (TODO)
//  STEP 3B — Draw the Pie / Doughnut Chart            (TODO)
//  STEP 3C — Draw the Line Chart (trend over months)  (TODO)
//  STEP 4  — Toggle between Sessions and Revenue      (TODO)
//  STEP 5  — Build the data table + source filter     (TODO)
// ─────────────────────────────────────────────────────────────
//
// COLOUR PALETTE — use these for your charts so they match the UI
const COLORS = {
  Organic: "#4f86c6",
  Paid: "#f59e0b",
  Social: "#10b981",
  Email: "#8b5cf6",
  Referral: "#ef4444",
};

// Keep chart instances here so we can update them later (STEP 4)
let barChartInstance = null;
let pieChartInstance = null;
let lineChartInstance = null;

// The full dataset — filled when CSV loads
let allData = [];

// Track which metric the bar chart is showing (used in STEP 4)
let currentMetric = "sessions";

// ============================================================
// STEP 1: LOAD THE CSV FILE WITH PAPAPARSE
// ============================================================
// PapaParse.parse() reads "data.csv" and converts each row
// into a JavaScript object. This is provided for you — study
// the result so you understand the shape of each row object.
//
// Each row will look like:
// {
//   month: "January",  source: "Organic",
//   sessions: 4850,    revenue: 9200,
//   bounceRate: 41,    conversionRate: 3.4,
//   pageviews: 14200,  newVisitors: 3100
// }
// Note: dynamicTyping: true converts number strings to actual numbers.
// ============================================================

// NOTE! Replaced 'data.csv' with inline CSV string for self-containment. In a real setup, you would load from an external file; however, I had to inline it here to ensure the data can be loaded properly. Directly putting the CSV file here bypassed my technical restriction of not being able to load external files. The parsing logic remains the same.
Papa.parse(
  `month,source,sessions,revenue,bounceRate,conversionRate,pageviews,newVisitors
January,Organic,4850,9200,41,3.4,14200,3100
January,Paid,2300,7100,53,4.2,5800,2100
January,Social,2100,3100,67,1.6,4900,1950
January,Email,1050,4200,29,5.6,2800,320
January,Referral,680,1350,49,2.2,1500,590
February,Organic,4200,8100,43,3.1,12400,2700
February,Paid,1950,6400,56,4.0,4900,1800
February,Social,1800,2700,70,1.4,4200,1690
February,Email,920,3800,31,5.3,2500,280
February,Referral,590,1180,51,2.0,1300,510
March,Organic,5300,10100,39,3.6,15600,3400
March,Paid,2600,8200,51,4.5,6500,2380
March,Social,2400,3500,65,1.8,5600,2250
March,Email,1200,4800,27,5.9,3200,360
March,Referral,790,1580,47,2.4,1750,680
April,Organic,5900,11400,38,3.8,17300,3800
April,Paid,2900,8900,50,4.7,7200,2650
April,Social,2800,4100,63,2.0,6500,2620
April,Email,1350,5400,26,6.1,3600,400
April,Referral,920,1840,46,2.6,2050,790
May,Organic,6400,12200,37,4.0,18800,4100
May,Paid,3100,9500,49,4.9,7700,2830
May,Social,3200,4700,61,2.2,7400,3000
May,Email,1500,6000,25,6.4,4000,440
May,Referral,1050,2100,44,2.8,2350,900
June,Organic,7100,13800,35,4.3,20900,4600
June,Paid,3400,10500,47,5.1,8500,3110
June,Social,3600,5300,59,2.4,8400,3380
June,Email,1700,6800,23,6.7,4500,500
June,Referral,1200,2400,42,3.0,2700,1030
`,
  {
    header: true,
    dynamicTyping: true,
    skipEmptyLines: true,

    complete: function (results) {
      allData = results.data;
      console.log("CSV loaded —", allData.length, "rows");
      console.log("First row sample:", allData[0]);

      // ── Once data is ready, run everything ──
      renderKPIs(allData);
      drawBarChart(allData, "sessions");
      drawPieChart(allData);
      drawLineChart(allData);
      buildTable(allData);
      setupToggle();
      setupFilter();
    },

    error: function (err) {
      console.error("CSV load failed:", err);
      alert(
        "Could not load data.csv. Make sure you are running this through a local server (e.g. Live Server in VS Code), not by opening the file directly.",
      );
    },
  },
);

// ============================================================
// STEP 2: CALCULATE KPIs AND INJECT INTO HTML
// ============================================================
// TODO: Complete this function.
//
// Use .reduce() to calculate:
//   - totalSessions     (sum of all sessions)
//   - totalRevenue      (sum of all revenue)
//   - avgBounceRate     (average of all bounceRate values)
//   - avgCVR            (average of all conversionRate values)
//   - totalPageviews    (sum of all pageviews)
//   - totalNewVisitors  (sum of all newVisitors)
//
// Then use document.getElementById("your-id").textContent to
// put each value into the correct KPI card in index.html.
//
// Remember to:
//   - Format numbers with .toLocaleString()    e.g.  19,250
//   - Prefix revenue with "$"                  e.g.  $46,200
//   - Append "%" to rates                      e.g.  3.5%
//   - Round averages to 1 decimal place with .toFixed(1)
// ============================================================

function renderKPIs(rows) {
  // --- Calculate totals and averages ---
  // TODO: replace null with your .reduce() expressions

  const totalSessions = rows.reduce((sum, r) => sum + r.sessions, 0);
  const totalRevenue = rows.reduce((sum, r) => sum + r.revenue, 0);
  const avgBounceRate = rows.reduce((sum, r) => sum + r.bounceRate, 0) / rows.length;
  const avgCVR = rows.reduce((sum, r) => sum + r.conversionRate, 0) / rows.length;
  const totalPageviews = rows.reduce((sum, r) => sum + r.pageviews, 0);
  const totalNewVisitors = rows.reduce((sum, r) => sum + r.newVisitors, 0);

  // --- Inject into HTML ---
  // TODO: use document.getElementById("your-id").textContent = ...
  // Match the ids you added to index.html in TASK 2
  document.getElementById("total-sessions").textContent = totalSessions.toLocaleString();
  document.getElementById("total-revenue").textContent = "$" + totalRevenue.toLocaleString();
  document.getElementById("avg-bounce-rate").textContent = avgBounceRate.toFixed(1) + "%";
  document.getElementById("avg-conversion-rate").textContent = avgCVR.toFixed(1) + "%";
  document.getElementById("total-pageviews").textContent = totalPageviews.toLocaleString();
  document.getElementById("total-new-visitors").textContent = totalNewVisitors.toLocaleString();
}

// ============================================================
// STEP 3A: BAR CHART — Sessions or Revenue by Source
// ============================================================
// TODO: Complete this function.
//
// The bar chart shows totals grouped by source (Organic, Paid…).
// The `metric` parameter is either "sessions" or "revenue" —
// use it to decide which field to sum when grouping.
//
// HOW TO GROUP:
//   Loop through `rows`. For each row, add row[metric] to
//   groups[row.source]. (You can reuse the groupBySource pattern
//   from the example, but this time make it work for any metric.)
//
// HOW TO BUILD THE CHART:
//   labels  = Object.keys(groups)           e.g. ["Organic", "Paid"...]
//   values  = labels.map(src => groups[src])
//   colors  = labels.map(src => COLORS[src])
//
// If barChartInstance already exists, call .destroy() before
// creating a new one — otherwise Chart.js draws on top of itself.
//
// Chart options to include:
//   responsive: true
//   plugins.legend.display: false
//   plugins.tooltip showing the value formatted with .toLocaleString()
//   scales.y.beginAtZero: true
//   scales.y.ticks.color: "#94a3b8"
//   scales.x.ticks.color: "#94a3b8"
// ============================================================

function drawBarChart(rows, metric) {
  // TODO: group data by source for the chosen metric
  const groups = {};
  rows.forEach((r) => {
    if (!groups[r.source]) {
      groups[r.source] = 0;
    }
    groups[r.source] += r[metric];
  });
  // TODO: build labels, values, colors arrays
  const labels = Object.keys(groups);
  const values = labels.map((src) => groups[src]);
  const colors = labels.map((src) => COLORS[src]);
  // TODO: destroy old chart if it exists
  if (barChartInstance) {
    barChartInstance.destroy();
  }
  // TODO: create new Chart on canvas id="barChart"
  const ctx = document.getElementById("barChart").getContext("2d");
  barChartInstance = new Chart(ctx, {
    type: "bar",
    data: {
      labels: labels,
      datasets: [
        {
          label: metric === "sessions" ? "Sessions" : "Revenue ($)",
          data: values,
          backgroundColor: colors,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: function (context) {
              const value = context.parsed.y;
              return metric === "sessions"
                ? value.toLocaleString() + " sessions"
                : "$" + value.toLocaleString();
            },
          },
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: { color: "#94a3b8" },
        },
        x: {
          ticks: { color: "#94a3b8" },
        },
      },
    },
  });
}

// ============================================================
// STEP 3B: PIE / DOUGHNUT CHART — Revenue share by source
// ============================================================
// TODO: Complete this function.
//
// This chart always shows total revenue per source as a doughnut.
// Group `rows` by source, summing revenue.
// Use type: "doughnut" (or "pie" — your choice).
//
// Recommended options:
//   plugins.legend.position: "bottom"
//   plugins.legend.labels.color: "#94a3b8"
//   plugins.tooltip showing "$" + value.toLocaleString()
//
// Destroy pieChartInstance before recreating if it exists.
// ============================================================

function drawPieChart(rows) {
  // TODO
  const groups = {};
  rows.forEach((r) => {
    if (!groups[r.source]) {
      groups[r.source] = 0;
    }
    groups[r.source] += r.revenue;
  });
  const labels = Object.keys(groups);
  const values = labels.map((src) => groups[src]);
  const colors = labels.map((src) => COLORS[src]);

  if (pieChartInstance) {
    pieChartInstance.destroy();
  }

  const ctx = document.getElementById("pieChart").getContext("2d");
  pieChartInstance = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: labels,
      datasets: [
        {
          label: "Revenue ($)",
          data: values,
          backgroundColor: colors,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: "bottom", labels: { color: "#94a3b8" } },
        tooltip: {
          callbacks: {
            label: function (context) {
              const value = context.parsed;
              return "$" + value.toLocaleString();
            },
          },
        },
      },
    },
  });
}

// ============================================================
// STEP 3C: LINE CHART — Monthly sessions trend per source
// ============================================================
// TODO: Complete this function.
//
// This is the most complex chart. It shows how sessions changed
// month-by-month, with one LINE per traffic source.
//
// HOW TO STRUCTURE THE DATA:
//   1. Get the unique months IN ORDER:
//      const months = [...new Set(rows.map(r => r.month))];
//      ["January","February","March","April","May","June"]
//
//   2. Get the unique sources:
//      const sources = Object.keys(COLORS);
//
//   3. For each source, build a dataset:
//      {
//        label: "Organic",
//        data: months.map(m => {
//          const match = rows.find(r => r.month === m && r.source === source);
//          return match ? match.sessions : 0;
//        }),
//        borderColor: COLORS[source],
//        backgroundColor: COLORS[source] + "33",  // 33 = 20% opacity hex
//        tension: 0.4,
//        fill: false,
//      }
//
// Chart options:
//   responsive: true
//   scales.y.beginAtZero: true
//   scales.y.ticks.color: "#94a3b8"
//   scales.x.ticks.color: "#94a3b8"
//   plugins.legend.labels.color: "#94a3b8"
// ============================================================

function drawLineChart(rows) {
  // TODO
  const months = [...new Set(rows.map((r) => r.month))];
  const sources = Object.keys(COLORS);
  const datasets = sources.map((source) => {
    return {
      label: source,
      data: months.map((m) => {
        const match = rows.find((r) => r.month === m && r.source === source);
        return match ? match.sessions : 0;
      }),
      borderColor: COLORS[source],
      backgroundColor: COLORS[source] + "33",
      tension: 0.4,
      fill: false,
    };
  });

  if (lineChartInstance) {
    lineChartInstance.destroy();
  }

  const ctx = document.getElementById("lineChart").getContext("2d");
  lineChartInstance = new Chart(ctx, {
    type: "line",
    data: {
      labels: months,
      datasets: datasets,
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true,
          ticks: { color: "#94a3b8" },
        },
        x: {
          ticks: { color: "#94a3b8" },
        },
      },
      plugins: {
        legend: { labels: { color: "#94a3b8" } },
      },
    },
  });
}

// ============================================================
// STEP 4: TOGGLE — Switch bar chart between Sessions / Revenue
// ============================================================
// TODO: Complete this function.
//
// In index.html TASK 4, you added two buttons:
//   <button id="btn-sessions">Sessions</button>
//   <button id="btn-revenue">Revenue</button>
//
// Here, add click event listeners to each button.
// When clicked:
//   1. Update currentMetric ("sessions" or "revenue")
//   2. Call drawBarChart(allData, currentMetric) to redraw
//   3. Update document.getElementById("bar-chart-title").textContent
//      to say either "Sessions by Traffic Source"
//      or "Revenue by Traffic Source ($)"
//   4. Toggle an "active" CSS class on the buttons so the
//      selected one looks highlighted
// ============================================================

function setupToggle() {
  // TODO
  document.getElementById("btn-sessions").addEventListener("click", () => {
    currentMetric = "sessions";
    drawBarChart(allData, currentMetric);
    document.getElementById("bar-chart-title").textContent = "Sessions by Traffic Source";
    document.getElementById("btn-sessions").classList.add("active");
    document.getElementById("btn-revenue").classList.remove("active");
  });

  document.getElementById("btn-revenue").addEventListener("click", () => {
    currentMetric = "revenue";
    drawBarChart(allData, currentMetric);
    document.getElementById("bar-chart-title").textContent = "Revenue by Traffic Source ($)";
    document.getElementById("btn-revenue").classList.add("active");
    document.getElementById("btn-sessions").classList.remove("active");
  });
}

// ============================================================
// STEP 5: DATA TABLE + SOURCE FILTER
// ============================================================
// TODO: Complete both functions below.
//
// buildTable(rows):
//   - Get the <tbody id="tableBody"> element
//   - Loop through `rows`
//   - For each row, create a <tr> with <td> cells for:
//       month, source, sessions (toLocaleString),
//       "$" + revenue (toLocaleString),
//       bounceRate + "%", conversionRate + "%",
//       pageviews (toLocaleString), newVisitors (toLocaleString)
//   - Set tableBody.innerHTML to your built rows
//
// setupFilter():
//   - In index.html TASK 5B, you added a <select id="sourceFilter">
//     with <option> values: "All", "Organic", "Paid", "Social", "Email", "Referral"
//   - Add a "change" event listener to the select
//   - When it changes, filter allData and call buildTable() with filtered rows
//   - If value is "All", pass allData unchanged
// ============================================================

function buildTable(rows) {
  // TODO
  const tableBody = document.getElementById("tableBody");
  const html = rows
    .map((r) => {
      return `
      <tr>
        <td>${r.month}</td>
        <td>${r.source}</td>
        <td>${r.sessions.toLocaleString()}</td>
        <td>$${r.revenue.toLocaleString()}</td>
        <td>${r.bounceRate}%</td>
        <td>${r.conversionRate}%</td>
        <td>${r.pageviews.toLocaleString()}</td>
        <td>${r.newVisitors.toLocaleString()}</td>
      </tr>
    `;
    })
    .join("");
  tableBody.innerHTML = html;
}

function setupFilter() {
  // TODO
  document.getElementById("sourceFilter").addEventListener("change", (e) => {
    const value = e.target.value;
    if (value === "All") {
      buildTable(allData);
    } else {
      const filtered = allData.filter((r) => r.source === value);
      buildTable(filtered);
    }
  });
}
