import { useState } from 'react';
import { Calendar, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import api from '../api/axiosClient';
import { useAuthSafe } from '../context/AuthContext';
import { toast } from 'react-hot-toast';

export default function BookingModal({ isOpen, onClose, room }) {
  const { user } = useAuthSafe();
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('11:00');
  const [specialNote, setSpecialNote] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const startHour = Number(startTime.split(':')[0]);
  const endHour = Number(endTime.split(':')[0]);
  const duration = endHour - startHour;
  const totalCost = duration > 0 ? duration * (room.hourlyRate || 0) : 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    if (!user) return;

    try {
      setLoading(true);
      await api.post('/bookings', {
        roomId: room._id,
        date,
        startTime,
        endTime,
        startHour,
        endHour,
        specialNote: specialNote || undefined,
      });
      toast.success('Room booked successfully!');
      onClose();
    } catch (err) {
      if (err.response?.status === 409) {
        setError('This room is already booked for the selected time slot.');
      } else {
        toast.error('Failed to create booking. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-surface-default rounded-2xl border border-border-default shadow-2xl w-full max-w-md p-6 animate-fade-in">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-serif text-lg font-semibold text-ink-default">Book {room.name}</h3>
          <button onClick={onClose} className="text-foreground hover:text-ink-default">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="label">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              className="input-field"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Start Time (08:00–19:00)</label>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                min="08:00"
                max="19:00"
                className="input-field"
              />
            </div>
            <div>
              <label className="label">End Time (up to 20:00)</label>
              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                min="09:00"
                max="20:00"
                className="input-field"
              />
            </div>
          </div>

          <div>
            <label className="label">Special Note (optional)</label>
            <textarea
              value={specialNote}
              onChange={(e) => setSpecialNote(e.target.value)}
              rows={3}
              placeholder="Anything we should know?"
              className="input-field"
            />
          </div>

          <div className="bg-surface-muted rounded-xl p-4 border border-border-default">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-foreground">Duration</span>
              <span className="text-ink-default font-medium">{duration} hour{duration !== 1 ? 's' : ''}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-foreground">Total</span>
              <span className="font-serif text-lg font-bold text-ink-default">${totalCost}</span>
            </div>
          </div>

          {error && (
            <div className="text-sm text-red-600 bg-red-50 rounded-lg p-3">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || duration <= 0}
            className={`w-full py-3 rounded-xl font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${loading || duration <= 0 ? 'bg-surface-muted text-foreground' : 'bg-ink-default text-white hover:bg-ink-dark'}`}
          >
            {loading ? 'Booking...' : 'Confirm Booking'}
          </button>
        </form>
      </div>
    </div>
  );
}
