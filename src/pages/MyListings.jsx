import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import api from '../api/axiosClient';
import ConfirmationModal from '../components/ConfirmationModal';

export default function MyListings() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    api.get('/my-listings').then((res) => {
      setRooms(res.data);
      setLoading(false);
    });
  }, []);

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await api.delete(`/rooms/${deleteId}`);
      toast.success('Room deleted.');
      setRooms((prev) => prev.filter((r) => r._id !== deleteId));
      setDeleteId(null);
    } catch (err) {
      toast.error('Failed to delete room.');
    }
  };

  if (loading) return <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">Loading listings...</div>;

  return (
    <section className="py-8 px-4 max-w-5xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <h1 className="font-serif text-2xl font-bold text-ink-default">My Listings</h1>
      </div>

      {rooms.length === 0 ? (
        <div className="text-center py-20 card">
          <div className="text-4xl mb-4">🏛️</div>
          <h3 className="font-serif text-xl font-bold text-ink-default mb-2">No rooms listed yet</h3>
          <p className="text-foreground">Add your first study room and start accepting bookings.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rooms.map((room) => (
            <article key={room._id} className="card p-5">
              <div className="relative h-32 mb-4">
                <img
                  src={room.image || 'https://images.unsplash.com/photo-1507842217100-20a89d1a303b?w=600&h=400&fit=crop'}
                  alt={room.name}
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
              <h3 className="font-serif text-lg font-bold text-ink-default mb-1">{room.name}</h3>
              <p className="text-sm text-foreground mb-3">{room.description}</p>
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-medium text-ink-default">$ {room.hourlyRate}/hr</span>
                <span className="text-xs font-medium text-ink-default">{room.bookingCount} bookings</span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => navigate(`/rooms/${room._id}`)}
                  className="flex-1 py-2 rounded-lg border border-border-default text-sm font-medium text-ink-default hover:bg-surface-muted"
                >
                  View
                </button>
                <button
                  onClick={() => navigate(`/rooms/${room._id}`)}
                  className="py-2 px-4 rounded-lg border border-border-default text-sm font-medium text-ink-default hover:bg-surface-muted"
                >
                  Edit
                </button>
                <button
                  onClick={() => setDeleteId(room._id)}
                  className="py-2 px-3 rounded-lg border border-border-default text-sm font-medium text-red-600 hover:bg-red-50"
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <ConfirmationModal
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Delete Room"
        content="Are you sure you want to delete this listing?"
        confirmLabel="Delete"
      />
    </section>
  );
}
