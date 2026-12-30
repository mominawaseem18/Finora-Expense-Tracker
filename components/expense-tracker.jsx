"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  ArrowDownLeft,
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bell,
  BriefcaseBusiness,
  CalendarDays,
  CarFront,
  ChartNoAxesCombined,
  Check,
  ChevronDown,
  CircleHelp,
  Coffee,
  CreditCard,
  Download,
  Ellipsis,
  FileText,
  Filter,
  GraduationCap,
  HeartPulse,
  Home,
  LayoutDashboard,
  Menu,
  Plus,
  Search,
  Settings,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  Utensils,
  Wallet,
  X,
} from "lucide-react";

const initialTransactions = [
  {
    id: 1,
    title: "Monthly salary",
    category: "Salary",
    type: "income",
    amount: 185000,
    date: "2026-12-01",
    method: "Bank transfer",
    description: "December salary",
  },
  {
    id: 2,
    title: "Grocery shopping",
    category: "Food",
    type: "expense",
    amount: 12450,
    date: "2026-12-20",
    method: "Debit card",
    description: "Weekly groceries",
  },
  {
    id: 3,
    title: "Netflix subscription",
    category: "Entertainment",
    type: "expense",
    amount: 1800,
    date: "2026-12-19",
    method: "Credit card",
    description: "Monthly subscription",
  },
  {
    id: 4,
    title: "Freelance project",
    category: "Business",
    type: "income",
    amount: 45000,
    date: "2026-12-17",
    method: "Bank transfer",
    description: "Website project",
  },
  {
    id: 5,
    title: "Fuel",
    category: "Transportation",
    type: "expense",
    amount: 6500,
    date: "2026-12-16",
    method: "Debit card",
    description: "Car fuel",
  },
  {
    id: 6,
    title: "Electricity bill",
    category: "Bills",
    type: "expense",
    amount: 9800,
    date: "2026-12-14",
    method: "Bank transfer",
    description: "December utilities",
  },
  {
    id: 7,
    title: "New headphones",
    category: "Shopping",
    type: "expense",
    amount: 15900,
    date: "2026-12-12",
    method: "Credit card",
    description: "Wireless headphones",
  },
  {
    id: 8,
    title: "Doctor visit",
    category: "Healthcare",
    type: "expense",
    amount: 3500,
    date: "2026-12-10",
    method: "Cash",
    description: "Routine checkup",
  },
  {
    id: 9,
    title: "Online course",
    category: "Education",
    type: "expense",
    amount: 7200,
    date: "2026-12-08",
    method: "Debit card",
    description: "Design course",
  },
];
const navItems = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Transactions", icon: CreditCard },
  { name: "Analytics", icon: ChartNoAxesCombined },
  { name: "Budget", icon: Wallet },
];
const categories = [
  "Food",
  "Shopping",
  "Transportation",
  "Education",
  "Bills",
  "Entertainment",
  "Healthcare",
  "Other",
  "Salary",
  "Business",
];
const categoryMeta = {
  Food: { icon: Utensils, color: "blue" },
  Shopping: { icon: ShoppingBag, color: "violet" },
  Transportation: { icon: CarFront, color: "amber" },
  Education: { icon: GraduationCap, color: "mint" },
  Bills: { icon: Home, color: "rose" },
  Entertainment: { icon: Activity, color: "sky" },
  Healthcare: { icon: HeartPulse, color: "coral" },
  Salary: { icon: BriefcaseBusiness, color: "mint" },
  Business: { icon: BriefcaseBusiness, color: "blue" },
  Other: { icon: Ellipsis, color: "slate" },
};
const weekData = [
  { day: "Mon", income: 48, expense: 30 },
  { day: "Tue", income: 68, expense: 42 },
  { day: "Wed", income: 54, expense: 34 },
  { day: "Thu", income: 84, expense: 51 },
  { day: "Fri", income: 62, expense: 39 },
  { day: "Sat", income: 92, expense: 58 },
  { day: "Sun", income: 72, expense: 46 },
];

function IconBox({ icon: Icon, tint = "blue", size = 20 }) {
  return (
    <span className={`icon-box ${tint}`}>
      <Icon size={size} strokeWidth={1.8} />
    </span>
  );
}
function formatMoney(value, currency = "PKR") {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}
function formatDate(value) {
  return new Date(`${value}T12:00:00`).toLocaleDateString("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function Sidebar({ active, setActive, open, close, transactionCount }) {
  return (
    <>
      {open && (
        <button
          className="mobile-scrim"
          aria-label="Close navigation"
          onClick={close}
        />
      )}
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="brand">
          <span className="brand-mark">
            <Activity size={20} strokeWidth={2.5} />
          </span>
          <span>
            Finora<span className="brand-dot"></span>
          </span>
          <button
            className="mobile-close"
            onClick={close}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="nav-list" aria-label="Main navigation">
          {navItems.map(({ name, icon: Icon }) => (
            <button
              key={name}
              onClick={() => {
                setActive(name);
                close();
              }}
              className={`nav-link ${active === name ? "active" : ""}`}
            >
              <Icon size={19} />
              <span>{name}</span>
              {name === "Transactions" && (
                <span className="nav-count">{transactionCount}</span>
              )}
            </button>
          ))}
        </nav>
        <div className="workspace-label tools-label">PREFERENCES</div>
        <nav className="nav-list" aria-label="Preferences">
          <button
            onClick={() => {
              setActive("Settings");
              close();
            }}
            className={`nav-link ${active === "Settings" ? "active" : ""}`}
          >
            <Settings size={19} />
            <span>Settings</span>
          </button>
          <button
            onClick={() => {
              setActive("Help Center");
              close();
            }}
            className={`nav-link ${active === "Help Center" ? "active" : ""}`}
          >
            <CircleHelp size={19} />
            <span>Help center</span>
          </button>
        </nav>
        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <div className="upgrade-icon">
              <Sparkles size={17} />
            </div>
            <strong>
              Make money
              <br />
              feel simple.
            </strong>
            <p>Unlock insights that help you grow.</p>
            <button onClick={() => setActive("Analytics")}>
              Explore insights <ArrowRight size={14} />
            </button>
          </div>
          <button className="profile-row" onClick={() => setActive("Settings")}>
            <span className="avatar large-avatar">MW</span>
            <span className="profile-copy">
              <strong>Momna WASEEM</strong>
              <small>Personal account</small>
            </span>
            <Ellipsis size={18} className="profile-more" />
          </button>
        </div>
      </aside>
    </>
  );
}
function Header({
  active,
  onAdd,
  onMenu,
  currency,
  setCurrency,
  notifications = [],
  onMarkNotificationsRead = () => {},
}) {
  const [dateOpen, setDateOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const unreadCount = (notifications || []).filter((n) => !n.read).length;
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          className="menu-button"
          onClick={onMenu}
          aria-label="Open navigation"
        >
          <Menu size={21} />
        </button>
        <div>
          <div className="breadcrumb">
            Workspace <span>/</span> <b>{active}</b>
          </div>
          <h1>{active === "Overview" ? "Good morning, Momna" : active}</h1>
        </div>
      </div>

      <div className="top-actions">
        <div className="currency-select">
          <span>Currency</span>
          <select
            aria-label="Currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
          >
            <option value="PKR">PKR</option>
            <option value="USD">USD</option>
          </select>
          <ChevronDown size={13} />
        </div>

        <div className="date-control">
          <button onClick={() => setDateOpen(!dateOpen)}>
            <CalendarDays size={16} />
            <span>December 2026</span>
            <ChevronDown size={14} />
          </button>

          {dateOpen && (
            <div className="date-popover">
              <strong>Showing December 2026</strong>
              <p>Your dashboard is filtered to this month.</p>
              <button onClick={() => setDateOpen(false)}>Done</button>
            </div>
          )}
        </div>

        <div style={{ position: "relative" }}>
          <button
            className="notification-button"
            aria-label="Notifications"
            onClick={() => {
              setShowNotifications((current) => !current);
              onMarkNotificationsRead?.();
            }}
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className="notification-count">{unreadCount}</span>
            )}
          </button>

          {showNotifications && (
            <div
              className="notification-dropdown"
              style={{
                position: "absolute",
                top: "48px",
                right: 0,
                width: "300px",
                maxWidth: "85vw",
                background: "var(--card, white)",
                color: "var(--foreground, #222)",
                border: "1px solid var(--border, #e5e7eb)",
                borderRadius: "12px",
                padding: "16px",
                zIndex: 100,
                boxShadow: "0 8px 25px rgba(0,0,0,0.12)",
              }}
            >
              <div className="panel-heading">
                <h2>Notifications</h2>
                <button
                  className="subtle-icon"
                  onClick={() => setShowNotifications(false)}
                >
                  <X size={16} />
                </button>
              </div>

              {notifications.length === 0 ? (
                <p className="empty-state">You are all caught up!</p>
              ) : (
                <div>
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      style={{
                        padding: "12px 0",
                        borderBottom: "1px solid var(--border, #e5e7eb)",
                      }}
                    >
                      <strong>{notification.message}</strong>
                      <p style={{ fontSize: "12px", opacity: 0.7 }}>
                        {notification.time}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <button className="add-button" onClick={onAdd}>
          <Plus size={17} /> <span>Add transaction</span>
        </button>
      </div>
    </header>
  );
}

function StatCard({ title, amount, change, icon, tint, note, currency }) {
  const positive = !change.startsWith("-");
  return (
    <article className="stat-card">
      <div className="stat-top">
        <span>{title}</span>
        <IconBox icon={icon} tint={tint} />
      </div>
      <strong className="stat-amount">{formatMoney(amount, currency)}</strong>
      <div className="stat-foot">
        <span className={`change-pill ${positive ? "positive" : "negative"}`}>
          {positive ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
          {change}
        </span>
        <span>{note}</span>
      </div>
    </article>
  );
}

function OverviewChart() {
  return (
    <div className="overview-chart">
      <div className="chart-y-labels">
        <span>250k</span>
        <span>200k</span>
        <span>150k</span>
        <span>100k</span>
        <span>50k</span>
        <span>0</span>
      </div>
      <div className="chart-plot">
        <div className="chart-grid">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} />
          ))}
        </div>
        <svg
          className="line-chart"
          viewBox="0 0 700 230"
          preserveAspectRatio="none"
          role="img"
          aria-label="Monthly income and expense trend"
        >
          <defs>
            <linearGradient id="incomeFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#3878f6" stopOpacity=".16" />
              <stop offset="100%" stopColor="#3878f6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 150 C40 140 54 166 95 127 S150 106 190 118 S240 74 285 99 S335 55 380 84 S432 69 475 93 S525 46 570 68 S625 37 700 50 L700 230 L0 230 Z"
            fill="url(#incomeFill)"
          />
          <path
            d="M0 150 C40 140 54 166 95 127 S150 106 190 118 S240 74 285 99 S335 55 380 84 S432 69 475 93 S525 46 570 68 S625 37 700 50"
            fill="none"
            stroke="#3978f6"
            strokeWidth="3"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M0 188 C44 174 55 194 95 168 S150 153 190 169 S239 133 285 153 S338 120 380 148 S430 127 475 153 S523 117 570 140 S630 110 700 124"
            fill="none"
            stroke="#9fc1ff"
            strokeWidth="2.5"
            strokeDasharray="5 5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="chart-x-labels">
          <span>Dec 01</span>
          <span>Dec 05</span>
          <span>Dec 10</span>
          <span>Dec 15</span>
          <span>Dec 20</span>
          <span>Dec 25</span>
          <span>Dec 31</span>
        </div>
      </div>
    </div>
  );
}

function SpendingBreakdown({ transactions, currency }) {
  const totals = useMemo(
    () =>
      categories
        .slice(0, 8)
        .map((name) => ({
          name,
          ...categoryMeta[name],
          amount: transactions
            .filter((t) => t.type === "expense" && t.category === name)
            .reduce((sum, t) => sum + Number(t.amount), 0),
        }))
        .filter((item) => item.amount > 0)
        .sort((a, b) => b.amount - a.amount),
    [transactions],
  );
  const total = totals.reduce((sum, item) => sum + item.amount, 0) || 1;
  const palette = [
    "#3978f6",
    "#a18af5",
    "#ffbd55",
    "#68c4a1",
    "#f1849a",
    "#71b7e9",
    "#ff9577",
    "#94a3b8",
  ];
  let offset = 0;
  const gradient = totals
    .map((item, index) => {
      const start = offset;
      offset += (item.amount / total) * 100;
      return `${palette[index % palette.length]} ${start}% ${offset}%`;
    })
    .join(", ");
  return (
    <div className="breakdown-content">
      <div className="donut-wrap">
        <div
          className="donut"
          style={{
            background: `conic-gradient(${gradient || "#e9edf4 0% 100%"})`,
          }}
        >
          <div className="donut-center">
            <span>Total spent</span>
            <strong>{formatMoney(total === 1 ? 0 : total, currency)}</strong>
          </div>
        </div>
      </div>
      <div className="category-list">
        {totals.slice(0, 5).map((item, i) => (
          <div className="category-line" key={item.name}>
            <span className="category-name">
              <i style={{ backgroundColor: palette[i % palette.length] }} />
              {item.name}
            </span>
            <strong>{formatMoney(item.amount, currency)}</strong>
            <small>{Math.round((item.amount / total) * 100)}%</small>
          </div>
        ))}
      </div>
    </div>
  );
}

function TransactionRows({
  transactions,
  currency,
  onEdit,
  onDelete,
  compact = false,
}) {
  const shown = compact ? transactions.slice(0, 5) : transactions;
  return (
    <div className="transaction-table-wrap">
      <table className="transaction-table">
        <thead>
          <tr>
            <th>Transaction</th>
            <th>Category</th>
            <th>Date</th>
            <th>Amount</th>
            {!compact && <th>Type</th>}
            {!compact && <th aria-label="Actions" />}
          </tr>
        </thead>
        <tbody>
          {shown.map((item) => {
            const meta = categoryMeta[item.category] || categoryMeta.Other;
            return (
              <tr key={item.id}>
                <td>
                  <div className="transaction-name">
                    <IconBox icon={meta.icon} tint={meta.color} size={18} />
                    <span>
                      <strong>{item.title}</strong>
                      <small>{item.method}</small>
                    </span>
                  </div>
                </td>
                <td>
                  <span className="category-chip">{item.category}</span>
                </td>
                <td className="date-cell">{formatDate(item.date)}</td>
                <td className={`amount-cell ${item.type}`}>
                  {item.type === "income" ? "+" : "−"}
                  {formatMoney(Number(item.amount), currency)}
                </td>
                {!compact && (
                  <td>
                    <span className={`type-label ${item.type}`}>
                      {item.type === "income" ? "Income" : "Expense"}
                    </span>
                  </td>
                )}
                {!compact && (
                  <td>
                    <div className="row-actions">
                      <button
                        aria-label={`Edit ${item.title}`}
                        onClick={() => onEdit(item)}
                      >
                        <SlidersHorizontal size={15} />
                      </button>
                      <button
                        aria-label={`Delete ${item.title}`}
                        onClick={() => onDelete(item.id)}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
      {shown.length === 0 && (
        <div className="empty-state">
          <Search size={21} />
          <strong>No transactions found</strong>
          <span>Try adjusting your search or filters.</span>
        </div>
      )}
    </div>
  );
}

function BudgetCard({ spend, budget, setBudget, currency }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(budget);
  const percent = budget > 0 ? Math.min((spend / budget) * 100, 100) : 0;
  return (
    <section className="panel budget-panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">MONTHLY PLAN</span>
          <h2>Your budget</h2>
        </div>

        <button
          className="subtle-icon"
          onClick={() => {
            setDraft(budget);
            setEditing(!editing);
          }}
          aria-label="Edit monthly budget"
        >
          <SlidersHorizontal size={17} />
        </button>
      </div>
      <div className="budget-numbers">
        <div>
          <strong>{formatMoney(spend, currency)}</strong>
          <span>spent this month</span>
        </div>
        <div className="budget-limit">
          <span>of</span>
          <strong>{formatMoney(budget, currency)}</strong>
        </div>
      </div>
      <div className="progress-track">
        <span style={{ width: `${percent}%` }} />
      </div>
      <div className="budget-foot">
        <span>
          {formatMoney(Math.max(budget - spend, 0), currency)} remaining
        </span>
        <strong>{Math.round(percent)}%</strong>
      </div>
      {percent >= 80 && (
        <div className="budget-warning">
          <span>Heads up</span> You&apos;ve used {Math.round(percent)}% of your
          monthly budget.
        </div>
      )}
      {editing && (
        <form
          className="budget-edit"
          onSubmit={(e) => {
            e.preventDefault();
            setBudget(Number(draft) || 0);
            setEditing(false);
          }}
        >
          <label htmlFor="budget-input">Monthly budget</label>
          <div>
            <input
              id="budget-input"
              type="number"
              min="0"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
            />
            <button className="save-small">Save</button>
          </div>
        </form>
      )}
    </section>
  );
}

function AddTransactionModal({ transaction, onClose, onSave, currency }) {
  const [form, setForm] = useState(
    transaction || {
      title: "",
      amount: "",
      category: "Food",
      type: "expense",
      date: new Date().toISOString().slice(0, 10),
      method: "Debit card",
      description: "",
    },
  );
  const [error, setError] = useState("");
  function update(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }
  async function submit(event) {
    event.preventDefault();
    if (!form.title.trim() || Number(form.amount) <= 0) {
      setError("Add a title and an amount greater than zero.");
      return;
    }
    await onSave({
      ...form,
      title: form.title.trim(),
      amount: Number(form.amount),
      _id: transaction?._id,
    });
  }
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <section
        className="transaction-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-heading"
      >
        <div className="modal-heading">
          <div>
            <span className="eyebrow">YOUR MONEY, YOUR WAY</span>
            <h2 id="modal-heading">
              {transaction ? "Edit transaction" : "Add transaction"}
            </h2>
            <p>Keep your finances up to date.</p>
          </div>
          <button
            className="subtle-icon"
            onClick={onClose}
            aria-label="Close dialog"
          >
            <X size={19} />
          </button>
        </div>
        <form onSubmit={submit}>
          <div className="type-toggle">
            <button
              type="button"
              className={
                form.type === "expense" ? "selected expense-choice" : ""
              }
              onClick={() => update("type", "expense")}
            >
              <ArrowUpRight size={16} /> Expense
            </button>
            <button
              type="button"
              className={form.type === "income" ? "selected income-choice" : ""}
              onClick={() => update("type", "income")}
            >
              <ArrowDownLeft size={16} /> Income
            </button>
          </div>
          <div className="form-grid">
            <label className="field wide">
              Transaction title
              <input
                autoFocus
                placeholder="e.g. Weekly groceries"
                value={form.title}
                onChange={(e) => update("title", e.target.value)}
              />
            </label>
            <label className="field">
              Amount ({currency})
              <input
                type="number"
                min="1"
                step="1"
                placeholder="0"
                value={form.amount}
                onChange={(e) => update("amount", e.target.value)}
              />
            </label>
            <label className="field">
              Category
              <select
                value={form.category}
                onChange={(e) => update("category", e.target.value)}
              >
                {categories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            </label>
            <label className="field">
              Date
              <input
                type="date"
                value={form.date}
                onChange={(e) => update("date", e.target.value)}
              />
            </label>
            <label className="field">
              Payment method
              <select
                value={form.method}
                onChange={(e) => update("method", e.target.value)}
              >
                {[
                  "Debit card",
                  "Credit card",
                  "Cash",
                  "Bank transfer",
                  "Mobile wallet",
                ].map((method) => (
                  <option key={method}>{method}</option>
                ))}
              </select>
            </label>
            <label className="field wide">
              Description <span className="optional">Optional</span>
              <textarea
                rows="2"
                placeholder="Add a note..."
                value={form.description}
                onChange={(e) => update("description", e.target.value)}
              />
            </label>
          </div>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <div className="modal-footer">
            <button type="button" className="cancel-button" onClick={onClose}>
              Cancel
            </button>
            <button className="add-button" type="submit">
              <Check size={16} />{" "}
              {transaction ? "Save changes" : "Add transaction"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

function Dashboard({
  transactions,
  currency,
  onEdit,
  onDelete,
  onAdd,
  budget,
  setBudget,
  setPage,
}) {
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, t) => a + Number(t.amount), 0);
  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, t) => a + Number(t.amount), 0);
  const balance = income - expenses;
  return (
    <>
      <section className="stats-grid">
        <StatCard
          title="Total balance"
          amount={balance + 483200}
          change="12.8%"
          icon={Wallet}
          tint="blue"
          note="vs. last month"
          currency={currency}
        />
        <StatCard
          title="Total income"
          amount={income}
          change="8.2%"
          icon={ArrowDownLeft}
          tint="mint"
          note="vs. last month"
          currency={currency}
        />
        <StatCard
          title="Total expenses"
          amount={expenses}
          change="-2.4%"
          icon={ArrowUpRight}
          tint="rose"
          note="vs. last month"
          currency={currency}
        />
        <StatCard
          title="Remaining balance"
          amount={balance}
          change="5.1%"
          icon={Activity}
          tint="violet"
          note="after expenses"
          currency={currency}
        />
        <article className="balance-highlight">
          <div className="highlight-copy">
            <span className="eyebrow">MONTHLY OVERVIEW</span>
            <h2>
              A little progress
              <br />
              adds up.
            </h2>
            <p>
              You&apos;ve saved{" "}
              <strong>
                {formatMoney(Math.max(income - expenses, 0), currency)}
              </strong>{" "}
              so far this month. Keep the good habits going.
            </p>
            <button onClick={() => setPage("Analytics")}>
              See your insights <ArrowRight size={15} />
            </button>
          </div>
          <div className="highlight-art" aria-hidden="true">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="art-spark">✳</div>
            <span className="art-label">
              YOUR
              <br />
              MONEY
              <br />
              <b>IN MOTION</b>
            </span>
            <div className="art-cube">
              <span />
              <span />
              <span />
            </div>
            <div className="art-dot dot-one" />
            <div className="art-dot dot-two" />
          </div>
        </article>
      </section>
      <section className="overview-grid">
        <article className="panel chart-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">YOUR CASH FLOW</span>
              <h2>Income vs expenses</h2>
            </div>
            <button className="period-select">
              This month <ChevronDown size={14} />
            </button>
          </div>
          <div className="chart-legend">
            <span>
              <i className="legend-income" /> Income
            </span>
            <span>
              <i className="legend-expense" /> Expenses
            </span>
          </div>
          <OverviewChart />
        </article>
        <article className="panel spending-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">WHERE IT GOES</span>
              <h2>Spending breakdown</h2>
            </div>
            <button
              className="subtle-icon"
              onClick={() => setPage("Analytics")}
              aria-label="View analytics"
            >
              <ArrowRight size={17} />
            </button>
          </div>
          <SpendingBreakdown transactions={transactions} currency={currency} />
        </article>
      </section>
      <section className="lower-grid">
        <BudgetCard
          spend={expenses}
          budget={budget}
          setBudget={setBudget}
          currency={currency}
        />
        <article className="panel recent-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">THE LATEST</span>
              <h2>Recent transactions</h2>
            </div>
            <button
              className="text-link"
              onClick={() => setPage("Transactions")}
            >
              View all <ArrowRight size={15} />
            </button>
          </div>
          <TransactionRows
            transactions={transactions}
            currency={currency}
            onEdit={onEdit}
            onDelete={onDelete}
            compact
          />
        </article>
      </section>
      <div className="footnote">
        <span>
          <span className="status-dot" /> All caught up
        </span>
        <span>Last synced just now</span>
      </div>
    </>
  );
}

function TransactionsPage({ transactions, currency, onEdit, onDelete, onAdd }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All types");
  const [category, setCategory] = useState("All categories");
  const filtered = transactions.filter(
    (t) =>
      `${t.title} ${t.category} ${t.method}`
        .toLowerCase()
        .includes(search.toLowerCase()) &&
      (filter === "All types" || t.type === filter.toLowerCase()) &&
      (category === "All categories" || t.category === category),
  );
  return (
    <>
      <section className="page-intro">
        <div>
          <span className="eyebrow">YOUR MONEY, ACCOUNTED FOR</span>
          <h2>Transaction history</h2>
          <p>Every little detail, all in one place.</p>
        </div>
        <button className="add-button" onClick={onAdd}>
          <Plus size={17} /> Add transaction
        </button>
      </section>
      <section className="panel transactions-panel">
        <div className="filters-row">
          <label className="search-field">
            <Search size={17} />
            <input
              aria-label="Search transactions"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search transactions..."
            />
          </label>
          <label className="filter-select">
            <Filter size={15} />
            <select
              aria-label="Filter by type"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option>All types</option>
              <option>Income</option>
              <option>Expense</option>
            </select>
            <ChevronDown size={14} />
          </label>
          <label className="filter-select">
            <select
              aria-label="Filter by category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>All categories</option>
              {categories.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            <ChevronDown size={14} />
          </label>
          <span className="result-count">{filtered.length} transactions</span>
        </div>
        <TransactionRows
          transactions={filtered}
          currency={currency}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      </section>
    </>
  );
}

function AnalyticsPage({ transactions, currency }) {
  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, t) => a + Number(t.amount), 0);
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, t) => a + Number(t.amount), 0);
  const items = categories
    .slice(0, 8)
    .map((name) => ({
      name,
      amount: transactions
        .filter((t) => t.type === "expense" && t.category === name)
        .reduce((a, t) => a + Number(t.amount), 0),
    }))
    .filter((x) => x.amount > 0)
    .sort((a, b) => b.amount - a.amount);
  return (
    <>
      <section className="page-intro">
        <div>
          <span className="eyebrow">A CLEARER PICTURE</span>
          <h2>Your money, at a glance</h2>
          <p>Patterns that help you make confident decisions.</p>
        </div>
        <button
          className="export-button"
          onClick={() => {
            const rows = [
              "Date,Title,Category,Type,Amount",
              ...transactions.map(
                (t) =>
                  `${t.date},${JSON.stringify(t.title)},${t.category},${t.type},${t.amount}`,
              ),
            ];
            const link = document.createElement("a");
            link.href = URL.createObjectURL(
              new Blob([rows.join("\n")], { type: "text/csv" }),
            );
            link.download = "Finora-transactions.csv";
            link.click();
            URL.revokeObjectURL(link.href);
          }}
        >
          <Download size={16} /> Export CSV
        </button>
      </section>
      <div className="stats-grid analytics-stats">
        <StatCard
          title="Income this month"
          amount={income}
          change="8.2%"
          icon={ArrowDownLeft}
          tint="mint"
          note="vs. last month"
          currency={currency}
        />
        <StatCard
          title="Expenses this month"
          amount={expenses}
          change="-2.4%"
          icon={ArrowUpRight}
          tint="rose"
          note="vs. last month"
          currency={currency}
        />
        <StatCard
          title="Net savings"
          amount={income - expenses}
          change="12.1%"
          icon={Activity}
          tint="blue"
          note="this month"
          currency={currency}
        />
      </div>
      <section className="overview-grid analytics-grid">
        <article className="panel chart-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">THIS WEEK</span>
              <h2>Income vs expenses</h2>
            </div>
          </div>
          <div className="chart-legend">
            <span>
              <i className="legend-income" /> Income
            </span>
            <span>
              <i className="legend-expense" /> Expenses
            </span>
          </div>
          <div className="bar-chart">
            {weekData.map((day) => (
              <div className="bar-column" key={day.day}>
                <div className="bar-pair">
                  <span
                    className="bar income-bar"
                    style={{ height: `${day.income}%` }}
                  />
                  <span
                    className="bar expense-bar"
                    style={{ height: `${day.expense}%` }}
                  />
                </div>
                <small>{day.day}</small>
              </div>
            ))}
          </div>
        </article>
        <article className="panel analytics-categories">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">THIS MONTH</span>
              <h2>Spending by category</h2>
            </div>
          </div>
          <div className="analytics-category-list">
            {items.map((item) => (
              <div className="analytics-category" key={item.name}>
                <div className="analytics-cat-top">
                  <span>{item.name}</span>
                  <strong>{formatMoney(item.amount, currency)}</strong>
                </div>
                <div className="progress-track">
                  <span
                    style={{
                      width: `${expenses ? (item.amount / expenses) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>
            ))}
            {!items.length && (
              <div className="empty-state">No expenses to analyze yet.</div>
            )}
          </div>
        </article>
      </section>
    </>
  );
}

function BudgetPage({ transactions, currency, budget, setBudget }) {
  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, t) => a + Number(t.amount), 0);
  return (
    <>
      <section className="page-intro">
        <div>
          <span className="eyebrow">SMALL STEPS, BIG PICTURE</span>
          <h2>Budget & spending</h2>
          <p>Build a plan that feels good to stick to.</p>
        </div>
      </section>
      <div className="budget-page-grid">
        <BudgetCard
          spend={expenses}
          budget={budget}
          setBudget={setBudget}
          currency={currency}
        />
        <section className="panel budget-tip">
          <IconBox icon={Sparkles} tint="blue" />
          <span className="eyebrow">A FRIENDLY REMINDER</span>
          <h2>
            Budgets are guideposts,
            <br />
            not guardrails.
          </h2>
          <p>
            Life happens. Use your budget to understand your habits, not to
            judge them. Small adjustments add up over time.
          </p>
        </section>
        <section className="panel budget-category-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">THIS MONTH</span>
              <h2>Category spending</h2>
            </div>
          </div>
          <div className="analytics-category-list">
            {categories.slice(0, 8).map((name) => {
              const amount = transactions
                .filter((t) => t.type === "expense" && t.category === name)
                .reduce((a, t) => a + Number(t.amount), 0);
              if (!amount) return null;
              return (
                <div className="analytics-category" key={name}>
                  <div className="analytics-cat-top">
                    <span>{name}</span>
                    <strong>{formatMoney(amount, currency)}</strong>
                  </div>
                  <div className="progress-track">
                    <span
                      style={{
                        width: `${Math.min((amount / (budget || 1)) * 100, 100)}%`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}

function SettingsPage({ currency, setCurrency, dark, setDark }) {
  const [name, setName] = useState("Momna Waseem");
  const [email, setEmail] = useState("your-email@example.com");
  const [saved, setSaved] = useState(false);
  return (
    <>
      <section className="page-intro">
        <div>
          <span className="eyebrow">MAKE IT YOURS</span>
          <h2>Settings</h2>
          <p>A few details to make Finora feel like home.</p>
        </div>
      </section>
      <div className="settings-grid">
        <section className="panel settings-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">YOUR PROFILE</span>
              <h2>Personal details</h2>
            </div>
            <span className="avatar large-avatar">MW</span>
          </div>
          <label className="field">
            Display name
            <input
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setSaved(false);
              }}
            />
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSaved(false);
              }}
            />
          </label>

          <button
            className="add-button settings-save"
            onClick={() => setSaved(true)}
          >
            {saved ? (
              <>
                <Check size={16} /> Saved
              </>
            ) : (
              "Save changes"
            )}
          </button>
        </section>
        <section className="panel settings-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">PREFERENCES</span>
              <h2>Your experience</h2>
            </div>
          </div>
          <label className="setting-row">
            <span>
              <strong>Display currency</strong>
              <small>Used across your dashboard</small>
            </span>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
            >
              <option value="PKR">PKR — Pakistani Rupee</option>
              <option value="USD">USD — US Dollar</option>
            </select>
          </label>
          <div className="setting-row">
            <span>
              <strong>Appearance</strong>
              <small>Choose a comfortable theme</small>
            </span>
            <div className="theme-toggle">
              <button
                className={!dark ? "selected" : ""}
                onClick={() => setDark(false)}
              >
                Light
              </button>
              <button
                className={dark ? "selected" : ""}
                onClick={() => setDark(true)}
              >
                Dark
              </button>
            </div>
          </div>
          <div className="setting-row">
            <span>
              <strong>Monthly reminders</strong>
              <small>Get a nudge to review your spending</small>
            </span>
            <input
              type="checkbox"
              defaultChecked
              className="check-input"
              aria-label="Monthly reminders"
            />
          </div>
        </section>
        <section className="panel settings-panel about-panel">
          <IconBox icon={Wallet} tint="blue" />
          <div>
            <strong>Finora</strong>
            <p>
              Your money, made a little simpler. Your financial data stays right
              here in this browser.
            </p>
          </div>
          <span>v1.0</span>
        </section>
      </div>
    </>
  );
}

function HelpCenterPage() {
  return (
    <>
      <section className="page-intro">
        <div>
          <span className="eyebrow">WE ARE HERE TO HELP</span>
          <h2>How can we help you?</h2>
          <p>Find answers to common questions about Finora</p>
        </div>
      </section>

      <div className="settings-grid">
        <section className="panel settings-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">GETTING STARTED</span>
              <h2>Using Finora</h2>
            </div>
            <CircleHelp size={22} />
          </div>

          <details>
            <summary>How do I add a transaction?</summary>
            <p>
              Click the Add transaction button, enter the details, and save your
              transaction.
            </p>
          </details>

          <details>
            <summary>How can I view my transactions?</summary>
            <p>
              Open the Transactions page from the sidebar to view and search
              your transaction history.
            </p>
          </details>

          <details>
            <summary>How can I manage my budget?</summary>
            <p>
              Open Budget from the sidebar to view your spending and update your
              monthly budget.
            </p>
          </details>
        </section>

        <section className="panel settings-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">ACCOUNT & PREFERENCES</span>
              <h2>Settings help</h2>
            </div>
            <Settings size={22} />
          </div>

          <details>
            <summary>How can I change my currency?</summary>
            <p>Go to Settings and select your preferred currency.</p>
          </details>

          <details>
            <summary>How can I change the appearance?</summary>
            <p>Open Settings and choose Light or Dark mode.</p>
          </details>

          <details>
            <summary>Where can I see spending insights?</summary>
            <p>Open Analytics to explore your income and expenses.</p>
          </details>
        </section>
      </div>
    </>
  );
}

export default function ExpenseTracker() {
  const API_URL =
    typeof window !== "undefined" && window.location.port === "8888"
      ? "/api/expenses"
      : "http://localhost:5000/api/expenses";
  console.log("API URL:", API_URL);

  const [transactions, setTransactions] = useState([]);
  const [notifications, setNotifications] = useState([]);

  function addNotification(message) {
    setNotifications((current) => [
      {
        id: Date.now() + Math.random(),
        message,
        time: new Date().toLocaleTimeString(),
        read: false,
      },
      ...current,
    ]);
  }
  function markNotificationsRead() {
    setNotifications((current) =>
      current.map((notification) => ({
        ...notification,
        read: true,
      })),
    );
  }
  const [currency, setCurrency] = useState("PKR");
  const [budget, setBudget] = useState(100000);
  const [page, setPage] = useState("Overview");
  const [modal, setModal] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Fetch expenses from backend
  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to fetch expenses");
        }

        const data = await response.json();
        setTransactions(data);
        console.log("Backend Expenses:", data);
      } catch (error) {
        console.log("Error fetching transactions:", error);
      }
    };

    if (API_URL) {
      fetchTransactions();
    }
  }, [API_URL]);

  // Load only frontend preferences
  useEffect(() => {
    try {
      const saved = localStorage.getItem("Finora-data-v1");

      if (saved) {
        const data = JSON.parse(saved);
        if (data.currency) setCurrency(data.currency);
        if (data.budget) setBudget(data.budget);
        setDark(Boolean(data.dark));
      }
    } catch {
      localStorage.removeItem("Finora-data-v1");
    }

    setHydrated(true);
  }, []);

  // Save frontend preferences
  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(
        "Finora-data-v1",
        JSON.stringify({ currency, budget, dark }),
      );
    }
  }, [currency, budget, dark, hydrated]);

  async function saveTransaction(item) {
    try {
      const isEditing = Boolean(item._id);

      const response = await fetch(
        isEditing ? `${API_URL}/${item._id}` : API_URL,
        {
          method: isEditing ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: item.title,
            amount: Number(item.amount),
            category: item.category,
            type: item.type,
            date: item.date,
            method: item.method,
            description: item.description,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Transaction save failed");
      }

      const savedExpense = data.expense || data;

      if (isEditing) {
        setTransactions((current) =>
          current.map((t) =>
            String(t._id || t.id) === String(item._id) ? savedExpense : t,
          ),
        );
      } else {
        setTransactions((current) => [savedExpense, ...current]);
      }

      console.log("Transaction saved:", savedExpense);
      addNotification(
        isEditing
          ? `Transaction "${savedExpense.title}" updated successfully.`
          : `Transaction "${savedExpense.title}" added successfully.`,
      );
    } catch (error) {
      console.error("Save Transaction Error:", error);
      alert(error.message);
    }
  }

  async function deleteTransaction(id) {
    if (!window.confirm("Delete this transaction? This cannot be undone.")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Delete failed");
      }

      setTransactions((current) =>
        current.filter((t) => String(t._id || t.id) !== String(id)),
      );

      console.log("Transaction deleted successfully");
      addNotification("Transaction deleted successfully.");
    } catch (error) {
      console.error("Delete Error:", error);
      alert(error.message);
    }
  }

  let content;
  if (page === "Transactions")
    content = (
      <TransactionsPage
        transactions={transactions}
        currency={currency}
        onEdit={setModal}
        onDelete={deleteTransaction}
        onAdd={() => setModal({})}
      />
    );
  else if (page === "Analytics")
    content = <AnalyticsPage transactions={transactions} currency={currency} />;
  else if (page === "Budget")
    content = (
      <BudgetPage
        transactions={transactions}
        currency={currency}
        budget={budget}
        setBudget={setBudget}
      />
    );
  else if (page === "Settings")
    content = (
      <SettingsPage
        currency={currency}
        setCurrency={setCurrency}
        dark={dark}
        setDark={setDark}
      />
    );
  else if (page === "Help Center") content = <HelpCenterPage />;
  else
    content = (
      <Dashboard
        transactions={transactions}
        currency={currency}
        onEdit={setModal}
        onDelete={deleteTransaction}
        onAdd={() => setModal({})}
        budget={budget}
        setBudget={setBudget}
        setPage={setPage}
      />
    );
  return (
    <div className={`app-shell ${dark ? "theme-dark" : ""}`}>
      <Sidebar
        active={page}
        setActive={setPage}
        open={menuOpen}
        close={() => setMenuOpen(false)}
        transactionCount={transactions.length}
      />
      <main className="main-area">
        <Header
          active={page}
          onAdd={() => setModal({})}
          onMenu={() => setMenuOpen(true)}
          currency={currency}
          setCurrency={setCurrency}
          notifications={notifications}
          onMarkNotificationsRead={markNotificationsRead}
        />
        <div className="content-area">{content}</div>
        <footer className="app-footer">
          <span>Made for a more mindful money life.</span>
          <span>
            © 2026 Finora <span className="footer-divider"></span>{" "}
            Privacy-first, always
          </span>
        </footer>
      </main>
      {modal !== null && (
        <AddTransactionModal
          key={modal.id || "new"}
          transaction={modal.id ? modal : null}
          currency={currency}
          onClose={() => setModal(null)}
          onSave={saveTransaction}
        />
      )}
    </div>
  );
}
