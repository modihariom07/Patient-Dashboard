import logo from '../assets/logo.svg'
import doctorImg from '../assets/Doctor.png'

function Header() {
  return (
    <header className="bg-white px-8 py-4 flex items-center justify-between rounded-2xl mx-6 mt-5">
      
      {/* Left - Logo */}
      <div className="flex items-center">
        <img src={logo} alt="Tech Care Logo" className="h-10" />
      </div>

      {/* Center - Navigation */}
      <nav className="flex items-center gap-8">
        <a href="#" className="flex items-center gap-2 bg-[#01F0D0] text-black px-4 py-2 rounded-full font-medium text-sm">
          <span>🏠</span>
          <span>Overview</span>
        </a>
        <a href="#" className="flex items-center gap-2 text-gray-500 text-sm hover:text-black">
          <span>👥</span>
          <span>Patients</span>
        </a>
        <a href="#" className="flex items-center gap-2 text-gray-500 text-sm hover:text-black">
          <span>📅</span>
          <span>Schedule</span>
        </a>
        <a href="#" className="flex items-center gap-2 text-gray-500 text-sm hover:text-black">
          <span>💬</span>
          <span>Message</span>
        </a>
        <a href="#" className="flex items-center gap-2 text-gray-500 text-sm hover:text-black">
          <span>💰</span>
          <span>Transactions</span>
        </a>
      </nav>

      {/* Right - Doctor Profile */}
      <div className="flex items-center gap-4">
        <img
          src={doctorImg}
          alt="Doctor"
          className="w-10 h-10 rounded-full object-cover"
        />
        <div>
          <p className="text-sm font-semibold">Dr. Jose Simmons</p>
          <p className="text-xs text-gray-400">General Practitioner</p>
        </div>
        <span className="text-gray-400 text-lg">⚙️</span>
        <span className="text-gray-400 text-lg">🔔</span>
      </div>

    </header>
  )
}

export default Header