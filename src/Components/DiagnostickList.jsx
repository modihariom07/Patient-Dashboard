function DiagnosticList({ data }) {
  return (
    <div className="bg-white rounded-2xl p-6">
      <h2 className="text-lg font-bold mb-4">Diagnostic List</h2>
      <table className="w-full">
        <thead>
          <tr className="bg-[#F6F7FB]">
            <th className="text-left text-sm font-semibold px-4 py-3">Problem/Diagnosis</th>
            <th className="text-left text-sm font-semibold px-4 py-3">Description</th>
            <th className="text-left text-sm font-semibold px-4 py-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {data?.map((diag, index) => (
            <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
              <td className="text-sm px-4 py-3">{diag.name}</td>
              <td className="text-sm px-4 py-3 text-gray-500">{diag.description}</td>
              <td className="text-sm px-4 py-3">
                <span className={`px-3 py-1 rounded-full text-xs font-medium
                  ${diag.status === 'Under Observation' ? 'bg-[#FFF3E0] text-orange-500' :
                    diag.status === 'Cured' ? 'bg-[#E8F5E9] text-green-500' :
                    'bg-[#F0F0F0] text-gray-500'}`}>
                  {diag.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default DiagnosticList