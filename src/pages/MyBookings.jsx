import { useEffect, useState } from 'react';
import { useAuthSafe } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import api from '../api/axiosClient';
import ConfirmationModal from '../components/ConfirmationModal';

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelId, setCancelId] = useState(null);
  const { user } = useAuthSafe();

  useEffect(() => {
    api.get('/bookings/my-bookings').then((res) => {
      setBookings(res.data);
      setLoading(false);
    });
  }, []);

  const handleCancel = async () => {
    if (!cancelId) return;
    try {
      await api.patch(`/bookings/${cancelId}/cancel`);
      toast.success('Booking cancelled.');
      setBookings((prev) => prev.map((b) => (b._id === cancelId ? { ...b, status: 'cancelled' } : b)));
      setCancelId(null);
    } catch (err) {
      toast.error('Failed to cancel booking.');
    }
  };

  if (loading) return <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">Loading bookings...</div>;

  return (
    <section className="py-8 px-4 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="font-serif text-2xl font-bold text-ink-default">My Bookings</h1>
      </div>

      {bookings.length === 0 ? (
        <div className="text-center py-20 card">
          <div className="text-4xl mb-4">📅</div>
          <h3 className="font-serif text-xl font-bold text-ink-default mb-2">No bookings yet</h3>
          <p className="text-foreground">Reserve a study room and it will appear here.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => {
            const isConfirmed = booking.status === 'confirmed';
            const today = new Date().toISOString().split('T')[0];
            const canCancel = isConfirmed && booking.date >= today;
            return (
              <div key={booking._id} className="card p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex gap-4 items-center">
                  <img
                    src={booking.roomId?.image || 'https://images.unsplash.com/photo-1507842217100-20a89d1a303b?w=200&h=150&fit=crop'}
                    alt={booking.roomId?.name}
                    className="w-24 h-24 object-cover rounded-xl"
                  />
                  <div>
                    <h3 className="font-serif text-lg font-bold text-ink-default">{booking.roomId?.name}</h3>
                    <p className="text-sm text-foreground">{booking.date} • {booking.startTime} – {booking.endTime}</p>
                    <p className="text-sm text-foreground">Total: ${booking.totalCost}</p>
                  </div>
                </div>
                <div className="flex flex-col md:flex-row gap-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    isConfirmed ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                  </span>
                  {canCancel && (
                    <button onClick={() => setCancelId(booking._id)} className="px-4 py-2 rounded-lg border border-border-default text-sm font-medium text-red-600 hover:bg-red-50">
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <ConfirmationModal
        isOpen={!!cancelId}
        onClose={() => setCancelId(null)}
        onConfirm={handleCancel}
        title="Cancel Booking"
        content="Are you sure you want to cancel this booking?"
        confirmLabel="Cancel Booking"
      />
    </section>
  );
}
