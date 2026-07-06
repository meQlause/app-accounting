import { createRoot, Root } from "react-dom/client";
import InvoiceTable from "./InvoiceTable";

let root: Root | null = null;

interface MountOptions {
  token: string;
  lastPayrollEvent?: { runAt: string; amount: string } | null;
}

// mount receives the same MiniAppMountOptions shape the shell defines in
// shell/src/types.ts: { token, lastPayrollEvent }. This mini-app just
// displays them — it doesn't know or care where the shell got them from.
export function mount(container: HTMLElement, options: MountOptions) {
  root = createRoot(container);
  root.render(
    <InvoiceTable
      token={options.token}
      initialPayrollEvent={options.lastPayrollEvent}
    />
  );
}

export function unmount() {
  if (root) {
    root.unmount();
    root = null;
  }
}

// standalone dev mode: auto-mount into #app when opened directly
const standaloneRoot = document.getElementById("app");
if (standaloneRoot) {
  mount(standaloneRoot, { token: "standalone-dev-token" });
}
