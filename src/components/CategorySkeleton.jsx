export default function CategorySkeleton() {
  return (
    <div className="flex flex-wrap gap-2">
      {Array.from({ length: 5 }).map((_, index) => (
        <div
          key={index}
          className="h-15 w-25 animate-pulse rounded-full bg-gray-200"
        />
      ))}
    </div>
  );
}