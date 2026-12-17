import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

interface Props {
  text: string;
  className?: string;
  preClassName?: string;
}

export default function CodeScroll({ text, className, preClassName }: Props) {
  return (
    <ScrollArea className={className}>
      <pre className={cn("w-max whitespace-pre", preClassName)}>{text}</pre>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  );
}
