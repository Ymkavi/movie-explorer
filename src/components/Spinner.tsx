import { cn } from "@/lib/utils";

const Spinner = ({ className, ...props }: React.ComponentProps<"div">) => {
  return (
    <div
      className={cn(
        "h-10 w-10 rounded-full border-4 border-[#dbdcef] border-r-primary animate-spin",
        className
      )}
      {...props}
    />
  );
};

export default Spinner;
