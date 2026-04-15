function Sidebar({ patient, allPatients }) {
  // Final guard against duplicate data from upstream
  const patientsToShow = (allPatients || []).filter((current, index, list) => {
    const currentKey = current.id
      ? String(current.id)
      : `${current.name}-${current.age}-${current.gender}`;

    return (
      index ===
      list.findIndex((item) => {
        const itemKey = item.id
          ? String(item.id)
          : `${item.name}-${item.age}-${item.gender}`;
        return itemKey === currentKey;
      })
    );
  });

  return (
    <div className="bg-white rounded-2xl overflow-hidden h-full">
      <div className="flex items-center justify-between px-6 py-4 border-b">
        <h2 className="text-lg font-bold">Patients</h2>
      </div>

      <ul className="overflow-y-auto max-h-[80vh]">
        {patientsToShow.map((p) => {
          const isSelected = p.name === patient?.name;

          return (
            <li
              key={p.id ?? `${p.name}-${p.age}`}
              className={`flex items-center justify-between px-6 py-3 cursor-pointer hover:bg-gray-50
              ${isSelected ? "bg-[#D8FCF7]" : ""}`}
            >
              <div className="flex items-center gap-3">
                <img
                  src={p.profile_picture}
                  alt={p.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-semibold">{p.name}</p>
                  <p className="text-xs text-gray-400">
                    {p.gender}, {p.age}
                  </p>
                </div>
              </div>
              <span className="text-gray-300">•••</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default Sidebar;
