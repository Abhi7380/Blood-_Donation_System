import { useEffect, useState } from 'react';
import axios from 'axios';

function DonorList() {
  const [donors, setDonors] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/donors').then(res => setDonors(res.data));
  }, []);

  return (
    <div>
      <h2>All Donors</h2>
      <ul>
        {donors.map((d, i) => (
          <li key={i}>{d.name} - {d.bloodGroup} - {d.phone}</li>
        ))}
      </ul>
    </div>
  );
}

export default DonorList;
