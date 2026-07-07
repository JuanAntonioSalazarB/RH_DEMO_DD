import { ButtonHTMLAttributes } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/shared/components/ui/Button";
import { cn } from "@/lib/utils";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  isLoading?: boolean;
  value?: string;
};

export default function FormSubmit({ children, className, isLoading, disabled, value, ...props }: Props) {
  return (
    <Button
      {...props}
      type="submit"
      disabled={isLoading || disabled}
      className={cn("w-full mt-5 cursor-pointer", className)}
    >
      {isLoading ? (
        <>
          <Loader2 className="mr-2 size-4 animate-spin" />
          <span>Por favor, espere...</span>
        </>
      ) : (
        children || value || "Enviar"
      )}
    </Button>
  );
}

