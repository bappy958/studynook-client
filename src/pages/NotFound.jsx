import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-4 text-center">
      <div className="text-6xl mb-6">📚</div>
      <h1 className="font-serif text-4xl font-bold text-ink-default mb-2">Room Not Found</h1>
      <p className="text-foreground mb-8 max-w-sm">
        The study room you're looking for doesn't exist or has been removed.
      </p>
      <Link to="/" className="btn-primary">
        Back to Home
      </Link>
    </section>
  );
}
