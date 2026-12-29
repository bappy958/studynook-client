import { Link } from 'react-router-dom';

export default function RoomCard({ room, isOwner, onEdit, onDelete }) {
  const amenities = (room.amenities || []).slice(0, 3);
  const more = Math.max(0, (room.amenities || []).length - 3);

  return (
    <article className="card group">
      <div className="relative h-48 overflow-hidden">
        <img
          src={room.image || 'https://images.unsplash.com/photo-1507842217100-20a89d1a303b?w=600&h=400&fit=crop'}
          alt={room.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-sm text-white px-3 py-1 rounded-lg text-sm font-medium">
          ${room.hourlyRate}/hr
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-serif text-lg font-semibold mb-1">{room.name}</h3>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{room.description}</p>
        <div className="flex items-center justify-between text-xs text-foreground mb-3">
          <span className="flex items-center gap-1">
            <span className="text-ink-default font-medium">{room.floor}</span>
          </span>
          <span className="text-ink-default font-medium">{room.capacity} seats</span>
        </div>
        <div className="flex flex-wrap gap-1.5 mb-3">
          {amenities.map((a) => (
            <span key={a} className="px-2 py-1 rounded-md text-xs font-medium bg-brass-default/10 text-brass-default border border-brass-default/20">
              {a}
            </span>
          ))}
          {more > 0 && (
            <span className="px-2 py-1 rounded-md text-xs font-medium bg-surface-muted text-foreground border border-border-default">
              +{more}
            </span>
          )}
        </div>
        <div className="flex items-center justify-between">
          <Link to={`/rooms/${room._id}`} className="btn-outline text-sm py-2 px-4">
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
