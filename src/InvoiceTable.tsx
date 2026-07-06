import { useEffect, useState } from "react";

interface Invoice {
  id: string;
  amount: string;
  status: string;
}

const invoices: Invoice[] = [
  { id: "INV-1001", amount: "$1,250.00", status: "Paid" },
  { id: "INV-1002", amount: "$430.50", status: "Pending" },
  { id: "INV-1003", amount: "$2,000.00", status: "Overdue" }
];

interface PayrollDetail {
  runAt: string;
  amount: string;
}

interface Props {
  token: string;
  // The shell passes the last known payroll event here, in case it fired
  // before this mini-app was mounted (e.g. it happened while the user was
  // on the HR page, before switching to Accounting).
  initialPayrollEvent?: PayrollDetail | null;
}

function formatNotice(detail: PayrollDetail): string {
  return `Payroll of ${detail.amount} ran at ${detail.runAt}`;
}

export default function InvoiceTable({ token, initialPayrollEvent }: Props) {
  // Cross-app communication: Accounting doesn't know HR exists. It just
  // listens for a plain window CustomEvent for events that happen *while
  // it's mounted*, and falls back to whatever the shell already buffered
  // for events that happened *before* it mounted.
  const [payrollNotice, setPayrollNotice] = useState<string | null>(
    initialPayrollEvent ? formatNotice(initialPayrollEvent) : null
  );

  useEffect(() => {
    function handlePayrollCompleted(e: Event) {
      const detail = (e as CustomEvent<PayrollDetail>).detail;
      setPayrollNotice(formatNotice(detail));
    }

    window.addEventListener("payroll:completed", handlePayrollCompleted);
    return () => {
      window.removeEventListener("payroll:completed", handlePayrollCompleted);
    };
  }, []);

  return (
    <div>
      <h2>Accounting - Invoices</h2>
      <p style={{ fontSize: 12, color: "#666" }}>
        shared auth token from shell: <code>{token}</code>
      </p>
      {payrollNotice && (
        <p style={{ fontSize: 12, color: "green" }}>
          "payroll:completed" — {payrollNotice}
        </p>
      )}
      <table border={1} cellPadding={8}>
        <thead>
          <tr>
            <th>Invoice #</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {invoices.map((inv) => (
            <tr key={inv.id}>
              <td>{inv.id}</td>
              <td>{inv.amount}</td>
              <td>{inv.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
