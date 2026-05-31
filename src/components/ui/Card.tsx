interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export default function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`bg-surface-container-lowest border border-outline-variant p-6 ${className}`}
    >
      {children}
    </div>
  );
}
