export function Skeleton({ className = '' }) {
  return (
    <div className={`animate-pulse rounded-xl bg-border-default dark:bg-border-dark ${className}`} />
  );
}
