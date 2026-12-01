import { ShoppingBag } from "lucide-react";

export default function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* BRAND */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
            <ShoppingBag size={22} aria-hidden="true" />
          </div>

          <span className="text-xl font-bold tracking-tight text-slate-900">
            Catalog<span className="text-blue-600">.</span>
          </span>
        </div>

        {/* NAVBAR DESCRIPTION */}
        <span className="hidden text-sm font-medium text-slate-500 sm:block">
          Product Explorer
        </span>
      </div>
    </header>
  );
}