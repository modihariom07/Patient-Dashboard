import heartIcon from '../assets/heart.svg'
import respiratoryIcon from '../assets/respiratory.svg'
import temperatureIcon from '../assets/temperature.svg'

function VitalStats({ patient }) {

  const latest = patient?.diagnosis_history?.slice(-1)[0]

  const stats = [
    {
      icon: respiratoryIcon,
      label: 'Respiratory Rate',
      value: latest?.respiratory_rate?.value,
      unit: 'bpm',
      status: latest?.respiratory_rate?.levels,
      bg: '#E0F3FA',
    },
    {
      icon: temperatureIcon,
      label: 'Temperature',
      value: latest?.temperature?.value,
      unit: '°F',
      status: latest?.temperature?.levels,
      bg: '#FFF8E1',
    },
    {
      icon: heartIcon,
      label: 'Heart Rate',
      value: latest?.heart_rate?.value,
      unit: 'bpm',
      status: latest?.heart_rate?.levels,
      bg: '#FFE6F1',
    },
  ]

  return (
    <div className="grid grid-cols-3 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-2xl p-5 flex flex-col gap-3"
          style={{ backgroundColor: stat.bg }}
        >
          {/* Icon */}
          <img
            src={stat.icon}
            alt={stat.label}
            className="w-12 h-12"
          />

          {/* Label */}
          <p className="text-sm text-gray-500">{stat.label}</p>

          {/* Value */}
          <p className="text-3xl font-bold">
            {stat.value}
            <span className="text-base font-normal ml-1">{stat.unit}</span>
          </p>

          {/* Status */}
          <p className="text-sm text-gray-400">
            {stat.status === 'Normal' ? '↕ Normal' :
             stat.status === 'Higher than Average' ? '↑ Higher than Average' :
             stat.status === 'Lower than Average' ? '↓ Lower than Average' :
             stat.status}
          </p>

        </div>
      ))}
    </div>
  )
}

export default VitalStats