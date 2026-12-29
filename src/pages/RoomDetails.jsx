import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import { Mail, Phone, Clock, Users, Edit, Trash2, Calendar } from 'lucide-react';
import BookingModal from '../components/BookingModal';
import ConfirmationModal from '../components/ConfirmationModal';
import api from '../api/axiosClient';

export default function RoomDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [editForm, setEditForm] = useState({});

  useEffect(() => {
    api.get(`/rooms/${id}`).then((res) => {
      setRoom(res.data);
      setEditForm({
        name: res.data.name,
        description: res.data.description || '',
        image: res.data.image || '',
        floor: res.data.floor || '',
        capacity: res.data.capacity || '',
        hourlyRate: res.data.hourlyRate || '',
        amenities: res.data.amenities?.join(', ') || '',
      });
      setLoading(false);
    });
  }, [id]);

  const isOwner = room?.owner?._id === user?._id || room?.owner === user?.id;

  const handleDelete = async () => {
    try {
      await api.delete(`/rooms/${id}`);
      toast.success('Room deleted.');
      navigate('/my-listings');
    } catch (err) {
      toast.error('Failed to delete room.');
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/rooms/${id}`, {
        ...editForm,
        amenities: editForm.amenities.split(',').map((a) => a.trim()).filter(Boolean),
      });
      toast.success('Room updated.');
      setEditOpen(false);
      api.get(`/rooms/${id}`).then((res) => setRoom(res.data));
    } catch (err) {
      toast.error('Failed to update room.');
    }
  };

  if (loading) return <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">Loading...</div>;
  if (!room) return <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">Room not found.</div>;

  return (
    <section className="py-8 px-4 max-w-5xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => navigate(-1)} className="p-2 rounded-lg border border-border-default hover:bg-surface-muted">
          ← Back
        </button>
        <h1 className="font-serif text-2xl font-bold text-ink-default">{room.name}</h1>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="relative h-80 rounded-2xl overflow-hidden border border-border-default shadow-lg">
          <img
            src={room.image || 'https://images.unsplash.com/photo-1507842217100-20a89d1a303b?w=800&h=600&fit=crop'}
            alt={room.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-6">
          <div>
            <p className="text-sm font-medium text-brass-default uppercase tracking-wider mb-1">${room.hourlyRate}/hr</p>
            <p className="text-lg text-foreground">{room.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-border-default bg-surface-muted">
              <p className="text-xs text-foreground mb-1">Floor</p>
              <p className="font-medium text-ink-default">{room.floor}</p>
            </div>
            <div className="p-4 rounded-xl border border-border-default bg-surface-muted">
              <p className="text-xs text-foreground mb-1">Capacity</p>
              <p className="font-medium text-ink-default">{room.capacity} seats</p>
            </div>
            <div className="p-4 rounded-xl border border-border-default bg-surface-muted">
              <p className="text-xs text-foreground mb-1">Bookings</p>
              <p className="font-medium text-ink-default">{room.bookingCount}</p>
            </div>
            <div className="p-4 rounded-xl border border-border-default bg-surface-muted">
              <p className="text-xs text-foreground mb-1">Owner</p>
              <p className="font-medium text-ink-default">{room.owner?.name || 'You'}</p>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-ink-default mb-2">Amenities</p>
            <div className="flex flex-wrap gap-2">
              {(room.amenities || []).map((a) => (
                <span key={a} className="px-3 py-1 rounded-lg border border-border-default text-sm text-foreground">
                  {a}
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            {!user ? (
              <button
                onClick={() => navigate('/login', { state: { from: location.pathname } })}
                className="flex-1 btn-outline"
              >
                Login to Book
              </button>
            ) : (
              <button onClick={() => setBookingOpen(true)} className="flex-1 btn-primary">
                Book Now
              </button>
            )}
            {isOwner && (
              <button onClick={() => setEditOpen(true)} className="btn-outline">
                Edit
              </button>
            )}
            {isOwner && (
              <button onClick={() => setDeleteOpen(true)} className="text-sm font-medium text-red-600 hover:text-red-700">
                Delete Room
              </button>
            )}
          </div>

          <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} room={room} />
          <ConfirmationModal
            isOpen={deleteOpen}
            onClose={() => setDeleteOpen(false)}
            onConfirm={handleDelete}
            title="Delete Room"
            content="Are you sure you want to delete this room? This cannot be undone."
            confirmLabel="Delete"
          />
        </div>
      </div>

      {editOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setEditOpen(false)} />
          <div className="relative bg-surface-default rounded-2xl border border-border-default shadow-2xl w-full max-w-md p-6 animate-fade-in">
            <h3 className="font-serif text-lg font-semibold text-ink-default mb-6">Edit Room</h3>
            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="label">Name</label>
                <input value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} className="input-field" />
              </div>
              <div>
                <label className="label">Description</label>
                <textarea value={editForm.description} onChange={(e) => setEditForm({ ...editForm, description: e.target.value })} rows={3} className="input-field" />
              </div>
              <div>
                <label className="label">Image URL</label>
                <input value={editForm.image} onChange={(e) => setEditForm({ ...editForm, image: e.target.value })} className="input-field" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Floor</label>
                  <input type="number" value={editForm.floor} onChange={(e) => setEditForm({ ...editForm, floor: e.target.value })} className="input-field" />
                </div>
                <div>
                  <label className="label">Capacity</label>
                  <input type="number" value={editForm.capacity} onChange={(e) => setEditForm({ ...editForm, capacity: e.target.value })} className="input-field" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Hourly Rate ($)</label>
                  <input type="number" value={editForm.hourlyRate} onChange={(e) => setEditForm({ ...editForm, hourlyRate: e.target.value })} className="input-field" />
                </div>
                <div>
                  <label className="label">Amenities (comma separated)</label>
                  <input value={editForm.amenities} onChange={(e) => setEditForm({ ...editForm, amenities: e.target.value })} className="input-field" />
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={() => setEditOpen(false)} className="flex-1 py-3 rounded-xl border border-border-default text-sm font-medium text-foreground hover:bg-surface-muted">Cancel</button>
                <button type="submit" className="flex-1 py-3 rounded-xl bg-ink-default text-white text-sm font-medium hover:bg-ink-dark transition-colors">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
