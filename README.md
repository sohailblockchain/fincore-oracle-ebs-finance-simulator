# FinCore – Oracle EBS Finance Workflow Simulator

A professional React.js interview demo for explaining Oracle EBS Finance concepts and end-to-end finance workflows.

## Included modules

- Dashboard
- General Ledger (GL)
- Accounts Payable (AP)
- Accounts Receivable (AR)
- Subledger Accounting (SLA)
- Procure-to-Pay (P2P)
- Order-to-Cash (O2C)
- Financial Reports

## Interactive interview flows

### P2P
Requisition → Purchase Order → Goods Receipt → Supplier Invoice → Invoice Validation → Payment → SLA → GL

Demo supplier: **ABC Technology Pvt Ltd**  
Purchase: **20 Laptops**  
Amount: **PKR 2,000,000**

### O2C
Sales Order → Customer Invoice → Customer Receipt → SLA → GL

Demo customer: **Alpha Enterprises**  
Amount: **PKR 750,000**

### GL
Create a journal, approve it, and post it.

### SLA
Review invoice/payment accounting and transfer concepts.

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Demo user

**Sohail Ahmed**  
Finance System Administrator  
FinCore Technologies Pvt Ltd  
Currency: PKR  
Period: AUG-26

Footer includes Sohail Ahmed's LinkedIn profile.
