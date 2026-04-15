import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js'
import { Line } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

function DiagnosisHistory({ data }) {

  // Last 6 months ka data
  const last6 = data?.slice(-6) || []

  const labels = last6.map(d => `${d.month} ${d.year}`)

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Systolic',
        data: last6.map(d => d.blood_pressure.systolic.value),
        borderColor: '#C26EB4',
        backgroundColor: 'rgba(194, 110, 180, 0.1)',
        pointBackgroundColor: '#C26EB4',
        pointRadius: 5,
        tension: 0.4,
        fill: false,
      },
      {
        label: 'Diastolic',
        data: last6.map(d => d.blood_pressure.diastolic.value),
        borderColor: '#7E6CAB',
        backgroundColor: 'rgba(126, 108, 171, 0.1)',
        pointBackgroundColor: '#7E6CAB',
        pointRadius: 5,
        tension: 0.4,
        fill: false,
      }
    ]
  }

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        min: 60,
        max: 180,
        grid: {
          color: '#f0f0f0',
        }
      },
      x: {
        grid: {
          display: false,
        }
      }
    }
  }

  // Latest month ki reading
  const latest = last6[last6.length - 1]
  const systolic = latest?.blood_pressure.systolic
  const diastolic = latest?.blood_pressure.diastolic

  return (
    <div className="bg-white rounded-2xl p-6">

      {/* Title */}
      <h2 className="text-lg font-bold mb-4">Diagnosis History</h2>

      <div className="flex gap-6">

        {/* Chart */}
        <div className="flex-1 bg-[#F4F0FE] rounded-2xl p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Blood Pressure</h3>
            <select className="text-sm text-gray-500 bg-transparent outline-none">
              <option>Last 6 months</option>
            </select>
          </div>
          <Line data={chartData} options={options} />
        </div>

        {/* BP Stats */}
        <div className="flex flex-col justify-center gap-6 w-[160px]">

          {/* Systolic */}
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-3 h-3 rounded-full bg-[#C26EB4] inline-block"></span>
              <span className="text-sm font-medium">Systolic</span>
            </div>
            <p className="text-2xl font-bold">{systolic?.value}</p>
            <p className="text-xs text-gray-400 mt-1">
              {systolic?.levels === 'Normal' ? '↕ Normal' : 
               systolic?.levels === 'Higher than Average' ? '↑ Higher than Average' : 
               '↓ Lower than Average'}
            </p>
          </div>

          <hr />

          {/* Diastolic */}
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-3 h-3 rounded-full bg-[#7E6CAB] inline-block"></span>
              <span className="text-sm font-medium">Diastolic</span>
            </div>
            <p className="text-2xl font-bold">{diastolic?.value}</p>
            <p className="text-xs text-gray-400 mt-1">
              {diastolic?.levels === 'Normal' ? '↕ Normal' :
               diastolic?.levels === 'Higher than Average' ? '↑ Higher than Average' :
               '↓ Lower than Average'}
            </p>
          </div>

        </div>
      </div>
    </div>
  )
}

export default DiagnosisHistory