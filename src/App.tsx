import Dashboard from "./pages/Dashboard";
import Historical from "./pages/Historical";
import { useState } from "react";

function App() {
  const [page, setPage] = useState("dashboard");

  return (
    <div className="min-h-screen bg-[#0f1117] text-slate-100">

     
      <nav className="sticky top-0 z-50 flex flex-col sm:flex-row sm:items-center sm:justify-between 
                      px-4 sm:px-6 py-3 sm:h-16 gap-3 sm:gap-0
                      bg-white/5 border-b border-white/[0.07] backdrop-blur-md">

        {/* LOGO */}
        <div className="flex items-center justify-between sm:justify-start gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-linear-to-br from-blue-400 to-indigo-500
                            flex items-center justify-center text-base">
              🌤️
            </div>
            <span className="text-sm sm:text-[15px] font-semibold tracking-tight text-slate-100">
              WeatherScope
            </span>
          </div>

          
          <div className="sm:hidden text-[10px] text-slate-400 bg-white/5 border border-white/10
                          px-2 py-1 rounded-full">
            Live
          </div>
        </div>

        <div className="flex w-full sm:w-auto bg-white/10 rounded-[10px] p-1 gap-1 overflow-x-auto">
          {["dashboard", "historical"].map((tab) => (
            <button
              key={tab}
              onClick={() => setPage(tab)}
              className={`flex-1 sm:flex-none px-4 py-2 sm:px-5 sm:py-1.5 
                rounded-[7px] text-[12px] sm:text-[13px] font-medium 
                whitespace-nowrap transition-all duration-150
                ${page === tab
                  ? "bg-blue-500 text-white shadow-sm"
                  : "text-slate-400 hover:text-slate-200 hover:bg-white/10"
                }`}
            >
              {tab === "dashboard" ? "Dashboard" : "Historical"}
            </button>
          ))}
        </div>

        
        <div className="hidden sm:block text-[11px] text-slate-500 bg-white/5 border border-white/10
                        px-3 py-1 rounded-full">
          Live data
        </div>
      </nav>

      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
        {page === "dashboard" && <Dashboard />}
        {page === "historical" && <Historical />}
      </main>

    </div>
  );
}

export default App;