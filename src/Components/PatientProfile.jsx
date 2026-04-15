

function PatientProfile({ patient }) {
  return (
    <div className="bg-white rounded-2xl p-6 flex flex-col gap-6">

      {/* Photo + Name */}
      <div className="flex flex-col items-center text-center gap-3">
        <img
          src={patient?.profile_picture}
          alt={patient?.name}
          className="w-24 h-24 rounded-full object-cover"
        />
        <h2 className="text-xl font-bold">{patient?.name}</h2>
      </div>

      {/* Info List */}
      <div className="flex flex-col gap-4">

        {/* Date of Birth */}
        <div className="flex items-center gap-3">
          <span className="text-xl">🎂</span>
          <div>
            <p className="text-xs text-gray-400">Date Of Birth</p>
            <p className="text-sm font-semibold">{patient?.date_of_birth}</p>
          </div>
        </div>

        {/* Gender */}
        <div className="flex items-center gap-3">
          <span className="text-xl">⚧</span>
          <div>
            <p className="text-xs text-gray-400">Gender</p>
            <p className="text-sm font-semibold">{patient?.gender}</p>
          </div>
        </div>

        {/* Contact */}
        <div className="flex items-center gap-3">
          <span className="text-xl">📞</span>
          <div>
            <p className="text-xs text-gray-400">Contact Info</p>
            <p className="text-sm font-semibold">{patient?.phone_number}</p>
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="flex items-center gap-3">
          <span className="text-xl">🚨</span>
          <div>
            <p className="text-xs text-gray-400">Emergency Contacts</p>
            <p className="text-sm font-semibold">{patient?.emergency_contact}</p>
          </div>
        </div>

        {/* Insurance */}
        <div className="flex items-center gap-3">
          <span className="text-xl">🛡️</span>
          <div>
            <p className="text-xs text-gray-400">Insurance Provider</p>
            <p className="text-sm font-semibold">{patient?.insurance_type}</p>
          </div>
        </div>

      </div>

      {/* Button */}
      <button className="w-full bg-[#01F0D0] text-black font-semibold py-3 rounded-full hover:opacity-90 transition">
        Show All Information
      </button>

    </div>
  )
}

export default PatientProfile