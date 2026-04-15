function LabResults({ results }) {
  return (
    <div className="bg-white rounded-2xl p-6">

      {/* Title */}
      <h2 className="text-lg font-bold mb-4">Lab Results</h2>

      {/* List */}
      <ul className="flex flex-col gap-2">
        {results?.map((result, index) => (
          <li
            key={index}
            className="flex items-center justify-between px-4 py-3 rounded-xl hover:bg-gray-50 cursor-pointer"
          >
            {/* Test Name - result directly string hai */}
            <span className="text-sm text-gray-700">{result}</span>

            {/* Download Icon */}
            <button className="text-gray-400 hover:text-black">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none"
                viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 3v12" />
              </svg>
            </button>
          </li>
        ))}
      </ul>

    </div>
  )
}

export default LabResults