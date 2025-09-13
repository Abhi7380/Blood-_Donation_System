import React from 'react';
import DonorForm from './components/DonorForm';
import DonorList from './components/DonorList';
import SearchDonor from './components/SearchDonor';

function App() {
  return (
    <div style={{ maxWidth: "800px", margin: "auto", padding: "20px" }}>
      <h1>🩸 Blood Donation Management System</h1>

      <section>
        <h2>🔍 Search Donors by Blood Group</h2>
        <SearchDonor />
      </section>

      <section>
        <h2>Register New Donor</h2>
        <DonorForm />
      </section>

      <section>
        <h2>All Donors</h2>
        <DonorList />
      </section>
    </div>
  );
}

export default App;
