import React from "react"
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js"
import { Doughnut } from "react-chartjs-2"

ChartJS.register(ArcElement, Tooltip, Legend)

const CategoryDonut = ({ transactions }) => {

  // only look at debit (spending) transactions
  const categoryMap = {}
  transactions
    .filter((tx) => tx.type === "debit")
    .forEach((tx) => {
      categoryMap[tx.category] = (categoryMap[tx.category] || 0) + tx.amount
    })

  const labels = Object.keys(categoryMap)
  const values = Object.values(categoryMap)
  const total  = values.reduce((a, b) => a + b, 0)

  const colors = [
    "rgba(52,211,153,0.8)",
    "rgba(239,68,68,0.8)",
    "rgba(251,191,36,0.8)",
    "rgba(139,92,246,0.8)",
    "rgba(59,130,246,0.8)",
    "rgba(236,72,153,0.8)",
  ]

  const data = {
    labels,
    datasets: [{
      data: values,
      backgroundColor: colors.slice(0, labels.length),
      borderColor: "rgba(15,17,23,1)",
      borderWidth: 3,
      hoverOffset: 6,
    }],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "70%",
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: "#71717a",
          font: { size: 11 },
          boxWidth: 10,
          boxHeight: 10,
          padding: 16,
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
          label: (ctx) => " $" + ctx.parsed.toLocaleString(),
        },
      },
    },
  }

  return (
    <div className="flex-1 min-w-[250px] bg-[#1a1d27] border border-white/[0.08] rounded-2xl p-6 flex flex-col gap-4">
      <div>
        <h2 className="text-base font-semibold text-white">Spending by Category</h2>
        <p className="text-xs text-zinc-500 mt-0.5">Where your money is going</p>
      </div>
      <div className="relative" style={{ height: "220px" }}>
        <Doughnut data={data} options={options} />
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <p className="text-xs text-zinc-500">Total Spent</p>
          <p className="text-xl font-bold text-white">${total.toLocaleString()}</p>
        </div>
      </div>
    </div>
  )
}

export default CategoryDonut;