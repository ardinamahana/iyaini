"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import ProvinceStatistics from "@/components/statistics/province-statistics"
import HospitalComparison from "@/components/statistics/hospital-comparison"
import Navigation from "@/components/navigation/navigation"
import ExcelImport from "@/components/data-import/excel-import"
import AdvancedPatientSearch from "@/components/patient-search/advanced-patient-search"

interface User {
  role: "hospital" | "health-service"
  hospital?: string
  name: string
}

interface HealthServiceDashboardProps {
  user: User
  onLogout: () => void
}

interface Patient {
  id: string
  name: string
  dateOfBirth: string
  age: number
  gender: "Male" | "Female" | "Other"
  address: string
  city: string
  diagnosis: string
  dialysisFrequency: string
}

export default function HealthServiceDashboard({ user, onLogout }: HealthServiceDashboardProps) {
  const [timeRange, setTimeRange] = useState<"daily" | "weekly" | "monthly" | "quarterly" | "semester" | "yearly">(
    "monthly",
  )
  const [activeTab, setActiveTab] = useState<"overview" | "import" | "search">("overview")
  const [importedPatients, setImportedPatients] = useState<Patient[]>([])

  const handleImportPatients = (patients: Patient[]) => {
    setImportedPatients((prev) => [...prev, ...patients])
  }

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar Navigation */}
      <Navigation user={user} onLogout={onLogout} />

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Provincial Overview</h1>
              <p className="text-slate-600 mt-1">Health Services Administrator</p>
            </div>
            <Button variant="outline" onClick={onLogout}>
              Logout
            </Button>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab("overview")}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === "overview"
                  ? "bg-blue-600 text-white"
                  : "bg-white text-slate-700 border border-slate-200 hover:border-slate-300"
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab("import")}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === "import"
                  ? "bg-blue-600 text-white"
                  : "bg-white text-slate-700 border border-slate-200 hover:border-slate-300"
              }`}
            >
              Import Data
            </button>
            <button
              onClick={() => setActiveTab("search")}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === "search"
                  ? "bg-blue-600 text-white"
                  : "bg-white text-slate-700 border border-slate-200 hover:border-slate-300"
              }`}
            >
              Search Patients
            </button>
          </div>

          {/* Main Content */}
          <div className="space-y-6">
            {activeTab === "overview" && (
              <>
                {/* Time Range Filter */}
                <div className="flex gap-2 flex-wrap">
                  {(["daily", "weekly", "monthly", "quarterly", "semester", "yearly"] as const).map((range) => (
                    <button
                      key={range}
                      onClick={() => setTimeRange(range)}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors capitalize ${
                        timeRange === range
                          ? "bg-blue-600 text-white"
                          : "bg-white text-slate-700 border border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      {range}
                    </button>
                  ))}
                </div>
                <ProvinceStatistics timeRange={timeRange} />
                <HospitalComparison timeRange={timeRange} />
              </>
            )}

            {activeTab === "import" && <ExcelImport onImport={handleImportPatients} />}

            {activeTab === "search" && <AdvancedPatientSearch patients={importedPatients} />}
          </div>
        </div>
      </div>
    </div>
  )
}
