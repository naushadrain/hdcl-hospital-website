import { cn } from "@/lib/utils";
import Reveal from "./reveal";

type Props = React.ComponentProps<"section"> & { animate?: boolean };

export default function SectionContainer({ className, children, animate = true, ...props }: Props) {
  return (
    <section className={cn("scroll-mt-24 py-16 lg:py-24", className)} {...props}>
      <div className="mx-auto max-w-7xl px-6">{animate ? <Reveal>{children}</Reveal> : children}</div>
    </section>
  );
}
