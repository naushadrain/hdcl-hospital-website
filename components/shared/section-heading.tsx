import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export default function SectionHeading({ eyebrow, title, description, align = "center", className }: Props) {
  return (
    <div className={cn("mb-12 max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p className="mb-3 text-sm font-semibold tracking-wider text-[#0756A5] uppercase">{eyebrow}</p>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-[#0B1220] md:text-4xl">{title}</h2>
      {description && <p className="mt-4 leading-7 text-gray-600">{description}</p>}
    </div>
  );
}
