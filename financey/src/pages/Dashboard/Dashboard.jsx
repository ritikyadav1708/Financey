import React, { useState, useEffect, useMemo, useCallback } from "react"
import { useSelector, useDispatch } from "react-redux"
import { addTransaction} from "../../redux/features/financeSlice"
import ExpenseChart  from "../../components/Charts/ExpenseChart"
import CategoryDonut from "../../components/Charts/CategoryDonut"
import BalanceLine   from "../../components/Charts/BalanceLine"

// ── tiny reusable StatCard ───────────────────────────────────────────
const StatCard = ({ title, value, icon, color, sub }) => (
  <div className="flex-1 min-w-[200px] bg-[#1a1d27] border border-white/[0.08] rounded-2xl p-5 flex flex-col gap-3">
    <div className="flex items-center justify-between">
      <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">{title}</span>
      <span className={"flex items-center justify-center w-8 h-8 rounded-lg " + color}>{icon}</span>
    </div>
    <p className="text-2xl font-bold text-white">${value.toLocaleString()}</p>
    <p className="text-xs text-zinc-500">{sub}</p>
  </div>
)

// ── main Dashboard ───────────────────────────────────────────────────
const Dashboard = () => {

  // useSelector — reads data FROM redux store
  const { balance, income, expenses, savings, transactions, budgets } =
    useSelector((state) => state.finance)

  // useDispatch — sends actions TO redux store
  const dispatch = useDispatch()

  // useState — local UI state (not needed in redux)
  const [showModal,    setShowModal]    = useState(false)
  const [filterType,   setFilterType]   = useState("all")
  const [searchQuery,  setSearchQuery]  = useState("")
  const [form, setForm] = useState({
    title: "", amount: "", category: "", type: "debit", date: ""
  })

  // useEffect — runs once on mount, sets page title
  useEffect(() => {
    document.title = "Dashboard | Financey"
    return () => { document.title = "Financey" }
  }, [])

  // useMemo — only recalculates when transactions/filter/search changes
  // prevents filtering on every single render
  const filteredTransactions = useMemo(() => {
    return transactions
      .filter((tx) => filterType === "all" || tx.type === filterType)
      .filter((tx) => tx.title.toLowerCase().includes(searchQuery.toLowerCase()))
  }, [transactions, filterType, searchQuery])

  // useCallback — function won't be re-created on every render
  const handleDelete = useCallback((id) => {
    dispatch(deleteTransaction(id))
  }, [dispatch])

  const handleAdd = useCallback(() => {
    if (!form.title || !form.amount || !form.date) return
    dispatch(addTransaction({
      id:       Date.now(),
      title:    form.title,
      amount:   parseFloat(form.amount),
      category: form.category || "other",
      type:     form.type,
      date:     form.date,
    }))
    setForm({ title: "", amount: "", category: "", type: "debit", date: "" })
    setShowModal(false)
  }, [form, dispatch])

  const categoryIcon = {
    income: "💰", food: "🍔", shopping: "🛍️",
    utilities: "⚡", subscription: "📺", other: "📦",
  }

  return (
    <div className="min-h-screen bg-[#0f1117] px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">

        {/* ── Page Header ─────────────────────────────────────────── */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Dashboard</h1>
            <p className="text-sm text-zinc-500 mt-0.5">Welcome back, John 👋</p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-semibold transition-colors duration-200 shadow-[0_0_18px_rgba(52,211,153,0.25)]"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path d="M12 5v14M5 12h14" />
            </svg>
            Add Transaction
          </button>
        </div>

        {/* ── Stat Cards ──────────────────────────────────────────── */}
        <div className="flex flex-wrap gap-4">
          <StatCard title="Total Balance"    value={balance}  sub="Updated just now"  color="bg-emerald-500/10 text-emerald-400"
            icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>}
          />
          <StatCard title="Monthly Income"   value={income}   sub="This month"        color="bg-blue-500/10 text-blue-400"
            icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7"/></svg>}
          />
          <StatCard title="Monthly Expenses" value={expenses} sub="This month"        color="bg-red-500/10 text-red-400"
            icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 5v14M5 12l7 7 7-7"/></svg>}
          />
          <StatCard title="Total Savings"    value={savings}  sub="This month"        color="bg-violet-500/10 text-violet-400"
            icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M20 12V7a2 2 0 00-2-2H6a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2v-2"/><path d="M16 12h6v4h-6z"/></svg>}
          />
        </div>

        {/* ── Charts Row ──────────────────────────────────────────── */}
        <div className="flex flex-wrap gap-6">
          <BalanceLine   transactions={transactions} currentBalance={balance} />
          <CategoryDonut transactions={transactions} />
        </div>

        {/* ── Bar Chart ───────────────────────────────────────────── */}
        <ExpenseChart transactions={transactions} />

        {/* ── Transactions + Budget ───────────────────────────────── */}
        <div className="flex flex-wrap gap-6">

          {/* Transactions list */}
          <div className="flex-[2] min-w-[300px] bg-[#1a1d27] border border-white/[0.08] rounded-2xl p-6 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-base font-semibold text-white">Recent Transactions</h2>
              <div className="flex items-center gap-1 bg-white/[0.04] border border-white/[0.06] rounded-lg p-1">
                {["all", "credit", "debit"].map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilterType(f)}
                    className={"px-3 py-1 rounded-md text-xs font-medium transition-all duration-150 " +
                      (filterType === f ? "bg-emerald-500 text-white" : "text-zinc-500 hover:text-white")}
                  >
                    {f.charAt(0).toUpperCase() + f.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Search */}
            <div className="flex items-center gap-2 bg-white/[0.05] border border-white/[0.08] rounded-lg px-3 py-2 focus-within:border-emerald-500/50 transition-all duration-200">
              <svg className="w-3.5 h-3.5 text-zinc-600 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
              </svg>
              <input
                type="text"
                placeholder="Search transactions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-sm text-zinc-300 placeholder-zinc-600 outline-none w-full"
              />
            </div>

            {/* List */}
            <div className="flex flex-col gap-2">
              {filteredTransactions.length === 0 && (
                <p className="text-sm text-zinc-600 text-center py-6">No transactions found</p>
              )}
              {filteredTransactions.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.06] transition-all duration-150 group">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{categoryIcon[tx.category] || "📦"}</span>
                    <div>
                      <p className="text-sm font-medium text-white">{tx.title}</p>
                      <p className="text-xs text-zinc-600">{tx.date} · {tx.category}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <p className={"text-sm font-semibold " + (tx.type === "credit" ? "text-emerald-400" : "text-red-400")}>
                      {tx.type === "credit" ? "+" : "-"}${tx.amount.toLocaleString()}
                    </p>
                    <button
                      onClick={() => handleDelete(tx.id)}
                      className="opacity-0 group-hover:opacity-100 flex items-center justify-center w-7 h-7 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-all duration-150"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Budget Tracker */}
          <div className="flex-1 min-w-[250px] bg-[#1a1d27] border border-white/[0.08] rounded-2xl p-6 flex flex-col gap-4">
            <h2 className="text-base font-semibold text-white">Budget Tracker</h2>
            <div className="flex flex-col gap-4">
              {budgets.map((b) => {
                const pct      = Math.min(Math.round((b.spent / b.limit) * 100), 100)
                const barColor = pct >= 90 ? "bg-red-500" : pct >= 70 ? "bg-yellow-500" : "bg-emerald-500"
                return (
                  <div key={b.id} className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-zinc-300">{b.category}</span>
                      <span className="text-xs text-zinc-500">${b.spent} / ${b.limit}</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                      <div
                        className={"h-full rounded-full transition-all duration-500 " + barColor}
                        style={{ width: pct + "%" }}
                      />
                    </div>
                    <p className={"text-xs " + (pct >= 90 ? "text-red-400" : "text-zinc-600")}>
                      {pct}% used {pct >= 90 ? "⚠️ Over budget!" : ""}
                    </p>
                  </div>
                )
              })}
            </div>
            <div className="mt-2 p-3 rounded-xl bg-emerald-500/[0.06] border border-emerald-500/20">
              <p className="text-xs text-emerald-400 font-medium">💡 Savings tip</p>
              <p className="text-xs text-zinc-500 mt-1">
                You are under budget on Utilities. Save ${200 - 85} more this month.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* ── Add Transaction Modal ────────────────────────────────────── */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
          <div className="w-full max-w-md bg-[#1a1d27] border border-white/[0.08] rounded-2xl p-6 flex flex-col gap-5 shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-white">Add Transaction</h2>
              <button
                onClick={() => setShowModal(false)}
                className="flex items-center justify-center w-7 h-7 rounded-lg text-zinc-500 hover:text-white hover:bg-white/[0.08] transition-all"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Type toggle */}
            <div className="flex gap-2">
              {["debit", "credit"].map((t) => (
                <button
                  key={t}
                  onClick={() => setForm((prev) => ({ ...prev, type: t }))}
                  className={"flex-1 py-2 rounded-lg text-sm font-medium border transition-all duration-150 " +
                    (form.type === t
                      ? t === "credit"
                        ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-400"
                        : "bg-red-500/10 border-red-500/40 text-red-400"
                      : "bg-white/[0.03] border-white/[0.08] text-zinc-500 hover:text-white")}
                >
                  {t === "credit" ? "➕ Income" : "➖ Expense"}
                </button>
              ))}
            </div>

            {/* Fields */}
            {[
              { label: "Title",    key: "title",    type: "text",   placeholder: "e.g. Grocery Store" },
              { label: "Amount",   key: "amount",   type: "number", placeholder: "e.g. 150"           },
              { label: "Category", key: "category", type: "text",   placeholder: "e.g. food"          },
              { label: "Date",     key: "date",     type: "date",   placeholder: ""                   },
            ].map((field) => (
              <div key={field.key} className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-zinc-400">{field.label}</label>
                <input
                  type={field.type}
                  placeholder={field.placeholder}
                  value={form[field.key]}
                  onChange={(e) => setForm((prev) => ({ ...prev, [field.key]: e.target.value }))}
                  className="bg-white/[0.05] border border-white/[0.08] rounded-lg px-3 py-2.5 text-sm text-zinc-300 placeholder-zinc-600 outline-none focus:border-emerald-500/60 transition-all duration-200"
                />
              </div>
            ))}

            <button
              onClick={handleAdd}
              className="w-full py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-semibold transition-colors duration-200"
            >
              Add Transaction
            </button>
          </div>
        </div>
      )}

    </div>
  )
}

export default Dashboard