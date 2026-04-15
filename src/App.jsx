  import Header from './components/Header'
  import Sidebar from './components/Sidebar'
  import DiagnosisHistory from './components/DiagnosisHistory'
  import DiagnosticList from './components/DiagnostickList'
  import VitalStats from './components/VitalStats'
  import LabResults from './components/LabResults'
  import PatientProfile from './components/PatientProfile'
  import usePatientData from './hooks/usePatientData'

  function App() {
    const { patient,allPatients,loading, error } = usePatientData()

    if (loading) return (
      <div className="flex items-center justify-center h-screen text-gray-500 text-xl">
        Loading...
      </div>
    )

    if (error) return (
      <div className="flex items-center justify-center h-screen text-red-500 text-xl">
        Error: {error}
      </div>
    )

    return (
    <div className="min-h-screen bg-[#F6F7FB]">

      {/* Header */}
      <Header />

      {/* Main Layout */}
      <div className="flex gap-4 p-4">

        {/* Left - Sidebar */}
        <div className="w-[280px] shrink-0">
          <Sidebar patient={patient} allPatients={allPatients} />
        </div>

        {/* Center - Main Content */}
        <div className="flex-1 flex flex-col gap-4">
          <DiagnosisHistory data={patient.diagnosis_history} />
          <VitalStats patient={patient} />
          <DiagnosticList data={patient.diagnostic_list} />
        </div>

        {/* Right - Profile + Lab Results */}
        <div className="w-[280px] shrink-0 flex flex-col gap-4">
          <PatientProfile patient={patient} />
          <LabResults results={patient.lab_results} />
        </div>

      </div>
    </div>
  )
  }

  export default App