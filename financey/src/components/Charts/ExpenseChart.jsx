import React from "react"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js"
import { Bar } from "react-chartjs-2"

// must register chart types you use
ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend)

const ExpenseChart = ({ transactions }) => {
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]

  // build two arrays of 12 zeros, one for income one for expense
  const incomeByMonth  = new Array(12).fill(0)
  const expenseByMonth = new Array(12).fill(0)

  // loop transactions and put amount in correct month bucket
  transactions.forEach((tx) => {
    const month = new Date(tx.date).getMonth() // 0=Jan, 11=Dec
    if (tx.type === "credit") incomeByMonth[month]  += tx.amount
    else                      expenseByMonth[month] += tx.amount
  })

  const data = {
    labels: months,
    datasets: [
      {
        label: "Income",
        data: incomeByMonth,
        backgroundColor: "rgba(52,211,153,0.15)",
        borderColor:     "rgba(52,211,153,0.8)",
        borderWidth: 2,
        borderRadius: 6,
        borderSkipped: false,
      },
      {
        label: "Expenses",
        data: expenseByMonth,
        backgroundColor: "rgba(239,68,68,0.15)",
        borderColor:     "rgba(239,68,68,0.8)",
        borderWidth: 2,
        borderRadius: 6,
        borderSkipped: false,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: "#71717a",
          font: { size: 12 },
          boxWidth: 12,
          boxHeight: 12,
        },
      },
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
        grid:  { color: "rgba(255,255,255,0.04)" },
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
    <div className="bg-[#1a1d27] border border-white/[0.08] rounded-2xl p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-white">Income vs Expenses</h2>
          <p className="text-xs text-zinc-500 mt-0.5">Monthly overview this year</p>
        </div>
        <span className="text-xs px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          2024
        </span>
      </div>
      <div style={{ height: "260px" }}>
        <Bar data={data} options={options} />
      </div>
    </div>
  )
}

export default ExpenseChart;