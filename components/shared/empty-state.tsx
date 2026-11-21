import { Inbox } from "lucide-react";

export default function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 py-16 text-center text-gray-500">
      <Inbox className="mb-3" size={36} />
      <p>{message}</p>
    </div>
  );
}
