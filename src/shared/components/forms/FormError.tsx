export default function FormError({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <p
      role="alert"
      className="mt-2 flex items-start gap-2 rounded-md px-3 py-2 text-sm text-red-700"
    >
      <span className="text-red-600">●</span>
      <span className="font-medium">{children}</span>
    </p>
  );
}