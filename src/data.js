export const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: '▦' },
  { id: 'gl', label: 'General Ledger', icon: '▤' },
  { id: 'ap', label: 'Accounts Payable', icon: '▧' },
  { id: 'ar', label: 'Accounts Receivable', icon: '▥' },
  { id: 'sla', label: 'Subledger Accounting', icon: '◇' },
  { id: 'p2p', label: 'Procure-to-Pay', icon: '⌁' },
  { id: 'o2c', label: 'Order-to-Cash', icon: '⇄' },
  { id: 'reports', label: 'Financial Reports', icon: '▥' }
]

export const revenueExpense = [
  { month: 'Mar', revenue: 9.2, expense: 6.3 },
  { month: 'Apr', revenue: 10.4, expense: 7.0 },
  { month: 'May', revenue: 11.7, expense: 7.8 },
  { month: 'Jun', revenue: 12.5, expense: 8.1 },
  { month: 'Jul', revenue: 14.0, expense: 8.9 },
  { month: 'Aug', revenue: 15.1, expense: 9.48 }
]

export const cashTrend = [18.2, 19.7, 21.1, 22.4, 24.1, 25.64]

export const initialJournals = [
  { no: 'JE-2608-001', source: 'Payables', category: 'Purchase Invoices', debit: 2000000, credit: 2000000, status: 'Posted' },
  { no: 'JE-2608-002', source: 'Receivables', category: 'Sales Invoices', debit: 750000, credit: 750000, status: 'Approved' },
  { no: 'JE-2608-003', source: 'Manual', category: 'Accrual', debit: 480000, credit: 480000, status: 'Draft' },
  { no: 'JE-2608-004', source: 'Cash Management', category: 'Payments', debit: 2000000, credit: 2000000, status: 'Posted' }
]

export const apInvoices = [
  { invoice: 'INV-ABC-8241', supplier: 'ABC Technology Pvt Ltd', po: 'PO-2608-1024', amount: 2000000, due: '30-AUG-26', status: 'Validated' },
  { invoice: 'INV-NET-414', supplier: 'NetLink Solutions', po: 'PO-2608-1017', amount: 925000, due: '27-AUG-26', status: 'Pending' },
  { invoice: 'INV-OFC-93', supplier: 'Office Mart', po: 'PO-2608-0998', amount: 315000, due: '25-AUG-26', status: 'Paid' }
]

export const arInvoices = [
  { invoice: 'AR-2608-301', customer: 'Alpha Enterprises', order: 'SO-2608-701', amount: 750000, due: '31-AUG-26', status: 'Open' },
  { invoice: 'AR-2608-302', customer: 'Pak Foods Ltd', order: 'SO-2608-698', amount: 1180000, due: '28-AUG-26', status: 'Partially Paid' },
  { invoice: 'AR-2608-286', customer: 'Metro Traders', order: 'SO-2608-655', amount: 420000, due: '20-AUG-26', status: 'Closed' }
]

export const p2pSteps = [
  ['Requisition', 'REQ-2608-0142'],
  ['Purchase Order', 'PO-2608-1024'],
  ['Goods Receipt', 'RCV-2608-610'],
  ['Supplier Invoice', 'INV-ABC-8241'],
  ['Invoice Validation', '3-Way Match'],
  ['Payment', 'PAY-2608-221'],
  ['SLA', 'Accounting Created'],
  ['GL', 'Journal Posted']
]

export const o2cSteps = [
  ['Sales Order', 'SO-2608-701'],
  ['Customer Invoice', 'AR-2608-301'],
  ['Customer Receipt', 'RCPT-2608-118'],
  ['SLA', 'Accounting Created'],
  ['GL', 'Journal Posted']
]
