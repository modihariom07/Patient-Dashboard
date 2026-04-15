const BASE_URL = 'https://fedskillstest.coalitiontechnologies.workers.dev';
const USERNAME = 'coalition';
const PASSWORD = 'skills-test';

export const fetchPatients = async () => {
  const response = await fetch(BASE_URL, {
    headers: {
      'Authorization': 'Basic ' + btoa(`${USERNAME}:${PASSWORD}`),
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch patient data');
  }

  const data = await response.json();
  return data;
};