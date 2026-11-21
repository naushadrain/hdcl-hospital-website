import { cn } from "@/lib/utils";

type Props = React.ComponentProps<"section">;

export default function SectionContainer({ className, children, ...props }: Props) {
  return (
    <section className={cn("py-16 lg:py-24", className)} {...props}>
      <div className="mx-auto max-w-7xl px-6">{children}</div>
    </section>
  );
}
