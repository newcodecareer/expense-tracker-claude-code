import { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const COLORS = ['#f0614a', '#f0a24a', '#c9a84c', '#2dd97a', '#5b9cf0', '#a06be8', '#4ecdc4'];

function SpendingChart({ transactions }) {
  const expensesByCategory = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const data = Object.entries(expensesByCategory).map(([name, value]) => ({ name, value }));

  if (data.length === 0) {
    return (
      <div className="spending-chart">
        <h2>Spending by Category</h2>
        <p className="no-data">No expenses to display.</p>
      </div>
    );
  }

  return (
    <div className="spending-chart">
      <h2>Spending by Category</h2>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1a1a22" />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 12, fill: '#62617a', fontFamily: 'Outfit, sans-serif' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={(v) => `$${v}`}
            tick={{ fontSize: 12, fill: '#62617a', fontFamily: 'Outfit, sans-serif' }}
            axisLine={false}
            tickLine={false}
            width={52}
          />
          <Tooltip
            formatter={(value) => [`$${value.toFixed(2)}`, 'Amount']}
            contentStyle={{
              background: '#1b1b24',
              border: '1px solid #23232f',
              borderRadius: '9px',
              color: '#eceae3',
              fontFamily: 'Outfit, sans-serif',
              fontSize: '13px',
            }}
            labelStyle={{ color: '#62617a', marginBottom: '4px', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em' }}
            cursor={{ fill: 'rgba(255,255,255,0.025)' }}
          />
          <Bar dataKey="value" radius={[5, 5, 0, 0]}>
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SpendingChart;
