"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"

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

interface ExcelImportProps {
  onImport: (patients: Patient[]) => void
}

export default function ExcelImport({ onImport }: ExcelImportProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [uploadStatus, setUploadStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [statusMessage, setStatusMessage] = useState("")

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const processFile = (file: File) => {
    setUploadStatus("loading")
    const reader = new FileReader()

    reader.onload = (e) => {
      try {
        const content = e.target?.result as string
        const lines = content.split("\n")
        const headers = lines[0].split(",").map((h) => h.trim().toLowerCase())

        const patients: Patient[] = []
        for (let i = 1; i < lines.length; i++) {
          if (!lines[i].trim()) continue

          const values = lines[i].split(",").map((v) => v.trim())
          const patient: Patient = {
            id: `P${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            name: values[0] || "",
            dateOfBirth: values[1] || "",
            age: Number.parseInt(values[2]) || 0,
            gender: (values[3] as "Male" | "Female" | "Other") || "Male",
            address: values[4] || "",
            city: values[5] || "",
            diagnosis: values[6] || "",
            dialysisFrequency: values[7] || "",
          }

          if (patient.name) {
            patients.push(patient)
          }
        }

        if (patients.length === 0) {
          setUploadStatus("error")
          setStatusMessage("No valid patient records found in the file")
        } else {
          setUploadStatus("success")
          setStatusMessage(`Successfully imported ${patients.length} patient records`)
          onImport(patients)
          setTimeout(() => setUploadStatus("idle"), 3000)
        }
      } catch (error) {
        setUploadStatus("error")
        setStatusMessage("Error parsing file. Please ensure it is a valid CSV format.")
      }
    }

    reader.readAsText(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)

    const files = e.dataTransfer.files
    if (files.length > 0) {
      processFile(files[0])
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files
    if (files && files.length > 0) {
      processFile(files[0])
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Import Historical Data</CardTitle>
        <CardDescription>Upload Excel or CSV files containing historical haemodialysis case data</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            isDragging ? "border-blue-500 bg-blue-50" : "border-slate-300 bg-slate-50 hover:border-slate-400"
          }`}
        >
          <div className="mb-4">
            <svg className="w-12 h-12 mx-auto text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </div>
          <p className="font-medium text-slate-900 mb-2">Drag and drop your file here</p>
          <p className="text-sm text-slate-600 mb-4">or click to select a file</p>
          <input type="file" accept=".csv,.xlsx,.xls" onChange={handleFileSelect} className="hidden" id="file-input" />
          <Button variant="outline" onClick={() => document.getElementById("file-input")?.click()}>
            Select File
          </Button>
        </div>

        {/* Status Messages */}
        {uploadStatus === "success" && (
          <Alert className="bg-green-50 border-green-200">
            <AlertDescription className="text-green-800">{statusMessage}</AlertDescription>
          </Alert>
        )}

        {uploadStatus === "error" && (
          <Alert className="bg-red-50 border-red-200">
            <AlertDescription className="text-red-800">{statusMessage}</AlertDescription>
          </Alert>
        )}

        {/* Format Instructions */}
        <div className="bg-slate-50 p-4 rounded-lg">
          <h3 className="font-medium text-slate-900 mb-2">Required CSV Format</h3>
          <code className="text-xs text-slate-700 block overflow-auto">
            Name,Date of Birth,Age,Gender,Address,City,Diagnosis,Dialysis Frequency
            <br />
            John Doe,1980-05-15,43,Male,123 Main St,Toronto,Chronic Kidney Disease,3x/week
          </code>
        </div>
      </CardContent>
    </Card>
  )
}
