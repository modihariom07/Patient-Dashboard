import { useState, useEffect } from "react";
import { fetchPatients } from "../utils/api";

const usePatientData = () => {
  const [patient, setPatient] = useState(null);
  const [allPatients, setAllPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPatients()
      .then((data) => {
      
        const patientsMap = new Map();
        data.forEach((patient) => {
          const key = patient.id
            ? String(patient.id)
            : `${patient.name}-${patient.age}-${patient.gender}`;

          if (!patientsMap.has(key)) {
            patientsMap.set(key, patient);
          }
        });
        const uniquePatients = Array.from(patientsMap.values());

        setAllPatients(uniquePatients);

        const jessica = uniquePatients.find((p) => p.name === "Jessica Taylor");

        setPatient(jessica);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return { patient, allPatients, loading, error };
};

export default usePatientData;
