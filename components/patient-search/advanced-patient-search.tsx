"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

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

interface AdvancedPatientSearchProps {
  patients: Patient[]
}

export default function AdvancedPatientSearch({ patients }: AdvancedPatientSearchProps) {
  const [searchName, setSearchName] = useState("")
  const [selectedGender, setSelectedGender] = useState<string>("all")
  const [selectedAgeRange, setSelectedAgeRange] = useState<string>("all")
  const [selectedCity, setSelectedCity] = useState<string>("all")
  const [selectedFrequency, setSelectedFrequency] = useState<string>("all")
  const [sortBy, setSortBy] = useState<"name" | "age" | "frequency">("name")

  const uniqueCities = useMemo(() => {
    const cities = [...new Set(patients.map((p) => p.city))].sort()
    return cities
  }, [patients])

  const uniqueFrequencies = useMemo(() => {
    const frequencies = [...new Set(patients.map((p) => p.dialysisFrequency))].sort()
    return frequencies
  }, [patients])

  const filteredPatients = useMemo(() => {
    let result = [...patients]

    // Filter by name
    if (searchName) {
      result = result.filter((p) => p.name.toLowerCase().includes(searchName.toLowerCase()))
    }

    // Filter by gender
    if (selectedGender !== "all") {
      result = result.filter((p) => p.gender === selectedGender)
    }

    // Filter by age range
    if (selectedAgeRange !== "all") {
      const [minAge, maxAge] = selectedAgeRange.split("-").map(Number)
      result = result.filter((p) => p.age >= minAge && p.age <= maxAge)
    }

    // Filter by city
    if (selectedCity !== "all") {
      result = result.filter((p) => p.city === selectedCity)
    }

    // Filter by dialysis frequency
    if (selectedFrequency !== "all") {
      result = result.filter((p) => p.dialysisFrequency === selectedFrequency)
    }

    // Sort results
    result.sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name)
      if (sortBy === "age") return a.age - b.age
      if (sortBy === "frequency") return Number.parseInt(a.dialysisFrequency) - Number.parseInt(b.dialysisFrequency)
      return 0
    })

    return result
  }, [patients, searchName, selectedGender, selectedAgeRange, selectedCity, selectedFrequency, sortBy])

  const stats = useMemo(() => {
    const totalCases = filteredPatients.length
    const avgAge =
      filteredPatients.length > 0 ? (filteredPatients.reduce((sum, p) => sum + p.age, 0) / totalCases).toFixed(1) : 0
    const genderBreakdown = {
      male: filteredPatients.filter((p) => p.gender === "Male").length,
      female: filteredPatients.filter((p) => p.gender === "Female").length,
      other: filteredPatients.filter((p) => p.gender === "Other").length,
    }

    return { totalCases, avgAge, genderBreakdown }
  }, [filteredPatients])

  return (
    <div className="space-y-6">
      {/* Search Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Advanced Patient Search</CardTitle>
          <CardDescription>Filter and search through imported patient records</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="search-name">Patient Name</Label>
              <Input
                id="search-name"
                placeholder="Search by name..."
                value={searchName}
                onChange={(e) => setSearchName(e.target.value)}
              />
            </div>

            {/* Gender Filter */}
            <div className="space-y-2">
              <Label htmlFor="gender-filter">Gender</Label>
              <select
                id="gender-filter"
                value={selectedGender}
                onChange={(e) => setSelectedGender(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Genders</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Age Range Filter */}
            <div className="space-y-2">
              <Label htmlFor="age-filter">Age Range</Label>
              <select
                id="age-filter"
                value={selectedAgeRange}
                onChange={(e) => setSelectedAgeRange(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Ages</option>
                <option value="0-18">0-18 years</option>
                <option value="19-30">19-30 years</option>
                <option value="31-50">31-50 years</option>
                <option value="51-70">51-70 years</option>
                <option value="71-150">71+ years</option>
              </select>
            </div>

            {/* City Filter */}
            <div className="space-y-2">
              <Label htmlFor="city-filter">Geographic Area (City)</Label>
              <select
                id="city-filter"
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Cities</option>
                {uniqueCities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            {/* Dialysis Frequency Filter */}
            <div className="space-y-2">
              <Label htmlFor="frequency-filter">Dialysis Frequency</Label>
              <select
                id="frequency-filter"
                value={selectedFrequency}
                onChange={(e) => setSelectedFrequency(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Frequencies</option>
                {uniqueFrequencies.map((freq) => (
                  <option key={freq} value={freq}>
                    {freq}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Options */}
            <div className="space-y-2">
              <Label htmlFor="sort-by">Sort By</Label>
              <select
                id="sort-by"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as "name" | "age" | "frequency")}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="name">Patient Name</option>
                <option value="age">Age</option>
                <option value="frequency">Dialysis Frequency</option>
              </select>
            </div>
          </div>

          {/* Reset Button */}
          <div className="mt-4">
            <Button
              variant="outline"
              onClick={() => {
                setSearchName("")
                setSelectedGender("all")
                setSelectedAgeRange("all")
                setSelectedCity("all")
                setSelectedFrequency("all")
              }}
            >
              Reset Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Total Cases</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900">{stats.totalCases}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Average Age</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900">{stats.avgAge}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Male</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">{stats.genderBreakdown.male}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Female</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-pink-600">{stats.genderBreakdown.female}</div>
          </CardContent>
        </Card>
      </div>

      {/* Results Table */}
      <Card>
        <CardHeader>
          <CardTitle>Search Results ({filteredPatients.length})</CardTitle>
          <CardDescription>
            Showing {filteredPatients.length} of {patients.length} patient records
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Name</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Age</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Gender</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">City</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Diagnosis</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Dialysis Frequency</th>
                </tr>
              </thead>
              <tbody>
                {filteredPatients.length > 0 ? (
                  filteredPatients.map((patient) => (
                    <tr key={patient.id} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="px-4 py-3 text-slate-900">{patient.name}</td>
                      <td className="px-4 py-3 text-slate-700">{patient.age}</td>
                      <td className="px-4 py-3 text-slate-700">{patient.gender}</td>
                      <td className="px-4 py-3 text-slate-700">{patient.city}</td>
                      <td className="px-4 py-3 text-slate-700">{patient.diagnosis}</td>
                      <td className="px-4 py-3 text-slate-700">{patient.dialysisFrequency}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                      No patients found matching your search criteria
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
