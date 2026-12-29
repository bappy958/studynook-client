import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthSafe } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import api from '../api/axiosClient';

const AMENITIES = ['Whiteboard', 'Projector', 'Wi-Fi', 'Power Outlets', 'Quiet Zone', 'Air Conditioning'];

export default function AddRoom() {
  const [form, setForm] = useState({
    name: '', description: '', image: '', floor: '', capacity: '', hourlyRate: '', amenities: [],
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuthSafe();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/rooms', { ...form, owner: user?.id });
      toast.success('Room added successfully!');
      navigate('/my-listings');
    } catch (err) {
      toast.error('Failed to add room.');
    } finally {
      setLoading(false);
    }
  };

  const toggleAmenity = (a) => {
    setForm((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(a) ? prev.amenities.filter((x) => x !== a) : [...prev.amenities, a],
    }));
  };

  return (
    <section className="py-8 px-4 max-w-2xl mx-auto">
      <h1 className="font-serif text-2xl font-bold text-ink-default mb-8">Add Study Room</h1>
      <form onSubmit={handleSubmit} className="card p-8 space-y-6">
        <div>
          <label className="label">Room Name</label>
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Quiet Reading Room A" className="input-field" required />
        </div>
        <div>
          <label className="label">Description</label>
          <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={4} placeholder="What makes this room special?" className="input-field" required />
        </div>
        <div>
          <label className="label">Image URL</label>
          <input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="https://example.com/image.jpg" className="input-field" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Floor</label>
            <input type="number" value={form.floor} onChange={(e) => setForm({ ...form, floor: Number(e.target.value) })} className="input-field" required />
          </div>
          <div>
            <label className="label">Capacity</label>
            <input type="number" value={form.capacity} onChange={(e) => setForm({ ...form, capacity: Number(e.target.value) })} className="input-field" required />
          </div>
        </div>
        <div>
          <label className="label">Hourly Rate ($)</label>
          <input type="number" step="0.01" value={form.hourlyRate} onChange={(e) => setForm({ ...form, hourlyRate: Number(e.target.value) })} className="input-field" required />
        </div>
        <div>
          <label className="label">Amenities</label>
          <div className="flex flex-wrap gap-2">
            {AMENITIES.map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => toggleAmenity(a)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  form.amenities.includes(a)
                    ? 'bg-brass-default text-white border-brass-default'
                    : 'border border-border-default text-foreground hover:bg-surface-muted'
                }`}
              >
                {a}
              </button>
            ))}
          </div>
        </div>
        <button type="submit" disabled={loading} className="w-full py-3 rounded-xl font-medium btn-primary">
          {loading ? 'Adding Room...' : 'Create Room'}
        </button>
      </form>
    </section>
  );
}
