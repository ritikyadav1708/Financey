import React from "react"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
} from "chart.js"
import { Line } from "react-chartjs-2"

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip)

const BalanceLine = ({ transactions, currentBalance }) => {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

  // build rolling balance for last 7 days
  const sorted   = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date))
  let running    = currentBalance
  const balances = []

  for (let i = 6; i >= 0; i--) {
    balances[i] = Math.round(running)
    const tx = sorted[i]
    if (tx) running -= tx.type === "credit" ? tx.amount : -tx.amount
  }

  const data = {
    labels: days,
    datasets: [{
      label: "Balance",
      data: balances,
      borderColor: "rgba(52,211,153,1)",
      borderWidth: 2,
      pointBackgroundColor: "rgba(52,211,153,1)",
      pointBorderColor: "#0f1117",
      pointBorderWidth: 2,
      pointRadius: 4,
      pointHoverRadius: 6,
      fill: true,
      backgroundColor: (ctx) => {
        const gradient = ctx.chart.ctx.createLinearGradient(0, 0, 0, 200)
        gradient.addColorStop(0, "rgba(52,211,153,0.15)")
        gradient.addColorStop(1, "rgba(52,211,153,0.00)")
        return gradient
      },
      tension: 0.4,
    }],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#1a1d27",
        borderColor: "rgba(255,255,255,0.08)",
        borderWidth: 1,
        titleColor: "#ffffff",
        bodyColor: "#71717a",
        padding: 12,
        callbacks: {
          label: (ctx) => " $" + ctx.parsed.y.toLocaleString(),
        },
      },
    },
    scales: {
      x: {
        grid:  { display: false },
        ticks: { color: "#52525b", font: { size: 11 } },
      },
      y: {
        grid:  { color: "rgba(255,255,255,0.04)" },
        ticks: {
          color: "#52525b",
          font: { size: 11 },
          callback: (v) => "$" + v.toLocaleString(),
        },
      },
    },
  }

  return (
    <div className="flex-[2] min-w-[280px] bg-[#1a1d27] border border-white/[0.08] rounded-2xl p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-white">Balance Trend</h2>
          <p className="text-xs text-zinc-500 mt-0.5">Last 7 days</p>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span className="text-xs text-zinc-500">Balance</span>
        </div>
      </div>
      <div style={{ height: "200px" }}>
        <Line data={data} options={options} />
      </div>
    </div>
  )
}

export default BalanceLine