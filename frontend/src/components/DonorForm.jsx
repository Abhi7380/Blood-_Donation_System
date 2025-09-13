import { useState } from 'react';
import axios from 'axios';

function DonorForm() {
  const [form, setForm] = useState({ name: '', age: '', bloodGroup: '', phone: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/donors', form);
    alert('Donor added!');
    setForm({ name: '', age: '', bloodGroup: '', phone: '' });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
      <input type="number" placeholder="Age" value={form.age} onChange={e => setForm({ ...form, age: e.target.value })} required />
      <input placeholder="Blood Group" value={form.bloodGroup} onChange={e => setForm({ ...form, bloodGroup: e.target.value })} required />
      <input placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} required />
      <button type="submit">Add Donor</button>
    </form>
  );
}

export default DonorForm;
