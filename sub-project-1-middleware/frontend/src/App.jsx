import React from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { create } from "zustand";
import axios from "axios";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from "recharts";

const API_BASE_URL = "http://localhost:4000";

// Zustand store for UI configuration state
const useDashboardStore = create((set) => ({
  monthlyBudget: 20.00,
  setMonthlyBudget: (limit) => set({ monthlyBudget: limit }),
}));

// API fetch helpers
const fetchStats = async () => {
  const { data } = await axios.get(`${API_BASE_URL}/api/usage/stats`);
  return data;
};

const fetchTimeline = async () => {
  const { data } = await axios.get(`${API_BASE_URL}/api/usage/timeline`);
  return data;
};

const fetchModelBreakdown = async () => {
  const { data } = await axios.get(`${API_BASE_URL}/api/usage/by-model`);
  return data;
};

// Loading Spinner Component
function Spinner() {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="w-10 h-10 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin-custom"></div>
    </div>
  );
}

// Error Alert Component
function ErrorAlert({ message }) {
  return (
    <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-800 text-sm flex items-center gap-3">
      <svg className="w-5 h-5 text-red-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
      <div>
        <span className="font-semibold">Query Failed:</span> {message}. Make sure the backend server is running on <code className="font-mono bg-red-100 px-1 py-0.5 rounded text-xs">localhost:4000</code>.
      </div>
    </div>
  );
}

export default function App() {
  const queryClient = useQueryClient();
  const { monthlyBudget } = useDashboardStore();

  // TanStack Query calls
  const statsQuery = useQuery({
    queryKey: ["usageStats"],
    queryFn: fetchStats,
  });

  const timelineQuery = useQuery({
    queryKey: ["usageTimeline"],
    queryFn: fetchTimeline,
  });

  const modelBreakdownQuery = useQuery({
    queryKey: ["modelBreakdown"],
    queryFn: fetchModelBreakdown,
  });

  const handleRefresh = () => {
    queryClient.invalidateQueries({ queryKey: ["usageStats"] });
    queryClient.invalidateQueries({ queryKey: ["usageTimeline"] });
    queryClient.invalidateQueries({ queryKey: ["modelBreakdown"] });
  };

  const isLoading = statsQuery.isLoading || timelineQuery.isLoading || modelBreakdownQuery.isLoading;
  const isError = statsQuery.isError || timelineQuery.isError || modelBreakdownQuery.isError;
  const errorMsg = statsQuery.error?.message || timelineQuery.error?.message || modelBreakdownQuery.error?.message;

  // Compute budget properties
  const totalCost = statsQuery.data?.totalCost || 0;
  const budgetPercentage = Math.min((totalCost / monthlyBudget) * 100, 100);
  const remainingBudget = Math.max(monthlyBudget - totalCost, 0);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header Bar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              TokenSense Dashboard
            </h1>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              LLM API Token Usage Tracking
            </p>
          </div>
          <button
            onClick={handleRefresh}
            className="self-start sm:self-auto flex items-center gap-1.5 px-4 py-2 border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold rounded-lg shadow-sm transition active:scale-95"
          >
            <svg className="w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 7.89H18" />
            </svg>
            Refresh Analytics
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-8 flex flex-col gap-8">
        
        {/* Error State */}
        {isError && <ErrorAlert message={errorMsg} />}

        {/* Loading Spinner */}
        {isLoading && <Spinner />}

        {/* Loaded Content */}
        {!isLoading && !isError && (
          <>
            {/* Stats Cards Section (Grid of 5 items) */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Total Cost</span>
                <div className="text-xl md:text-2xl font-extrabold text-blue-600 tracking-tight mt-1">
                  ${totalCost.toFixed(5)}
                </div>
                <p className="text-[10px] text-slate-400 mt-1">USD pricing equivalent</p>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Total Tokens</span>
                <div className="text-xl md:text-2xl font-extrabold text-slate-800 tracking-tight mt-1">
                  {(statsQuery.data?.totalTokens || 0).toLocaleString()}
                </div>
                <p className="text-[10px] text-slate-400 mt-1">Input + Output combined</p>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Input Tokens</span>
                <div className="text-xl md:text-2xl font-extrabold text-slate-800 tracking-tight mt-1">
                  {(statsQuery.data?.totalInputTokens || 0).toLocaleString()}
                </div>
                <p className="text-[10px] text-slate-400 mt-1">Prompt / context volume</p>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Output Tokens</span>
                <div className="text-xl md:text-2xl font-extrabold text-slate-800 tracking-tight mt-1">
                  {(statsQuery.data?.totalOutputTokens || 0).toLocaleString()}
                </div>
                <p className="text-[10px] text-slate-400 mt-1">Assistant response volume</p>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm col-span-2 md:col-span-1">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Call Count</span>
                <div className="text-xl md:text-2xl font-extrabold text-slate-800 tracking-tight mt-1">
                  {statsQuery.data?.callCount || 0}
                </div>
                <p className="text-[10px] text-slate-400 mt-1">Total proxy queries logged</p>
              </div>
            </div>

            {/* Budget Progress Card */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide">Monthly Budget Control</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Threshold budget comparison details</p>
                </div>
                <div className="text-xs font-semibold text-slate-500 bg-slate-100 border border-slate-200 rounded-lg px-3 py-1">
                  Budget Limit: <span className="text-slate-800">${monthlyBudget.toFixed(2)}</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden border border-slate-200/50">
                <div
                  className="bg-blue-600 h-full rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${budgetPercentage}%` }}
                ></div>
              </div>

              <div className="flex justify-between items-center text-xs mt-3">
                <span className="text-slate-500 font-medium">
                  {budgetPercentage.toFixed(1)}% spent
                </span>
                <span className="font-semibold text-emerald-600">
                  Remaining: ${remainingBudget.toFixed(4)}
                </span>
              </div>
            </div>

            {/* Charts Section (Line and Bar) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Cost over time LineChart */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col gap-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide">Cost Over Time</h3>
                  <p className="text-xs text-slate-400">Total daily aggregate cost timeline</p>
                </div>
                <div className="h-72 w-full">
                  {timelineQuery.data && timelineQuery.data.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={timelineQuery.data} margin={{ top: 10, right: 10, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                        <XAxis dataKey="_id" stroke="#64748B" fontSize={10} />
                        <YAxis stroke="#64748B" fontSize={10} tickFormatter={(v) => `$${v.toFixed(3)}`} />
                        <Tooltip
                          contentStyle={{ background: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: "8px", fontSize: "11px" }}
                        />
                        <Legend wrapperStyle={{ fontSize: "11px" }} />
                        <Line
                          type="monotone"
                          dataKey="cost"
                          name="Daily Spend ($)"
                          stroke="#2563EB"
                          strokeWidth={2.5}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="h-full flex items-center justify-center text-xs text-slate-400">No daily cost points available</div>
                  )}
                </div>
              </div>

              {/* Model Breakdown BarChart */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col gap-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide">Spend By Model</h3>
                  <p className="text-xs text-slate-400">Total accumulated cost comparison per model</p>
                </div>
                <div className="h-72 w-full">
                  {modelBreakdownQuery.data && modelBreakdownQuery.data.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={modelBreakdownQuery.data} margin={{ top: 10, right: 10, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                        <XAxis dataKey="_id" stroke="#64748B" fontSize={10} />
                        <YAxis stroke="#64748B" fontSize={10} tickFormatter={(v) => `$${v.toFixed(3)}`} />
                        <Tooltip
                          contentStyle={{ background: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: "8px", fontSize: "11px" }}
                        />
                        <Legend wrapperStyle={{ fontSize: "11px" }} />
                        <Bar
                          dataKey="totalCost"
                          name="Model Cost ($)"
                          fill="#10B981"
                          radius={[4, 4, 0, 0]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="h-full flex items-center justify-center text-xs text-slate-400">No model usage data available</div>
                  )}
                </div>
              </div>

            </div>
          </>
        )}
      </main>
    </div>
  );
}
