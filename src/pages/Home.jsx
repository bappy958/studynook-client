import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../api/axiosClient';
import RoomCard from '../components/RoomCard';
import { Skeleton } from '../components/Skeleton';

export default function Home() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/rooms?latest=true').then((res) => {
      setRooms(res.data);
      setLoading(false);
    });
  }, []);

  return (
    <section className="py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <div className="bg-surface-default border border-border-default rounded-3xl p-8 md:p-12 mb-12 overflow-hidden relative">
          <div className="absolute inset-0 -z-10 bg-brass-default/5" />
          <div className="flex flex-col lg:flex-row gap-8 items-center">
            <div className="flex-1">
              <span className="text-brass-default font-medium tracking-wide uppercase text-sm">University Library</span>
              <h1 className="font-serif text-4xl md:text-6xl font-bold text-ink-default mb-4 leading-tight">
                Find Your Perfect Study Room
              </h1>
              <p className="text-lg text-foreground mb-8 max-w-lg">
                Quiet, comfortable study spaces across campus floors. Book your
                room for focused work, group projects, or exam preparation.
              </p>
              <Link to="/rooms" className="btn-primary">
                Explore Rooms
              </Link>
            </div>
            <div className="w-full lg:w-1/2 flex justify-center">
              <div className="relative h-64 w-full max-w-md rounded-2xl overflow-hidden border border-border-default shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1507842217100-20a89d1a303b?w=800&h=600&fit=crop"
                  alt="Library study room"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-end mb-6">
          <h2 className="font-serif text-2xl font-bold text-ink-default">Available Study Rooms</h2>
          <Link to="/rooms" className="text-sm font-medium text-ink-default hover:text-brass-default transition-colors">
            See all rooms
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="card">
                <Skeleton className="h-48 w-full" />
                <div className="p-4 space-y-2">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-5 w-1/2" />
                  <div className="flex gap-2">
                    <Skeleton className="h-6 w-16" />
                    <Skeleton className="h-6 w-20" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rooms.map((room) => (
              <RoomCard key={room._id} room={room} />
            ))}
          </div>
        )}
      </motion.div>

      <section className="max-w-7xl mx-auto py-16">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="card p-6 text-center">
            <div className="w-12 h-12 bg-brass-default/10 rounded-lg flex items-center justify-center mx-auto mb-4 text-brass-default">
              📖
            </div>
            <h3 className="font-serif text-lg font-bold text-ink-default mb-2">Browse &amp; Choose</h3>
            <p className="text-sm text-foreground">Explore available rooms across all library floors with real-time availability.</p>
          </div>
          <div className="card p-6 text-center">
            <div className="w-12 h-12 bg-brass-default/10 rounded-lg flex items-center justify-center mx-auto mb-4 text-brass-default">
              📅
            </div>
            <h3 className="font-serif text-lg font-bold text-ink-default mb-2">Pick Your Time</h3>
            <p className="text-sm text-foreground">Select date and time slot that works for your study session.</p>
          </div>
          <div className="card p-6 text-center">
            <div className="w-12 h-12 bg-brass-default/10 rounded-lg flex items-center justify-center mx-auto mb-4 text-brass-default">
              ✅
            </div>
            <h3 className="font-serif text-lg font-bold text-ink-default mb-2">Confirm Booking</h3>
            <p className="text-sm text-foreground">Get instant confirmation and your room is reserved.</p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto py-16 bg-surface-muted rounded-3xl border border-border-default p-8 md:p-12">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="flex-1">
            <h2 className="font-serif text-3xl font-bold text-ink-default mb-4">Library Study Spaces &amp; Quiet Hours</h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-brass-default">🕐</span>
                <div>
                  <p className="font-medium text-ink-default">Quiet Reading Room</p>
                  <p className="text-sm text-foreground">Open 7:00 AM – 10:00 PM daily. Silent study only.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-brass-default">🤝</span>
                <span>
                  <p className="font-medium text-ink-default">Group Study Rooms</p>
                  <p className="text-sm text-foreground">Perfect for project teams and discussions. Reservations recommended.</p>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-brass-default">💻</span>
                <span>
                  <p className="font-medium text-ink-default">Computer Lab</p>
                  <p className="text-sm text-foreground">High-speed internet and printing available on the second floor.</p>
                </span>
              </li>
            </ul>
          </div>
          <div className="w-full lg:w-1/2 flex justify-center">
            <div className="relative h-64 w-full max-w-md rounded-2xl overflow-hidden border border-border-default shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800&h=600&fit=crop"
                alt="Quiet reading room"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
