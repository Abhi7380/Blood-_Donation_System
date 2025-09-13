import { useState } from 'react';
import axios from 'axios';

function SearchDonor() {
  const [group, setGroup] = useState('');
  const [results, setResults] = useState([]);

  const handleSearch = async () => {
    const res = await axios.get(`http://localhost:5000/api/donors/search/${group}`);
    setResults(res.data);
  };

  return (
    <div style={{ marginBottom: "30px" }}>
      <input
        placeholder="Enter blood group (e.g., O+)"
        value={group}
        onChange={(e) => setGroup(e.target.value)}
        style={{ padding: "8px", marginRight: "10px" }}
      />
      <button onClick={handleSearch}>Search</button>

      <ul>
        {results.map((d, i) => (
          <li key={i}>{d.name} - {d.bloodGroup} - {d.phone}</li>
        ))}
      </ul>
    </div>
  );
}

export default SearchDonor;
