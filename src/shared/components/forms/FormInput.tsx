import { clsx } from "clsx";
import { forwardRef, InputHTMLAttributes } from "react";
import { LucideIcon } from "lucide-react";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  icon?: LucideIcon;
};

const FormInput = forwardRef<HTMLInputElement, Props>((props, ref) => {
  const { className, icon: Icon, ...rest } = props;

  return (
    <div className="relative w-full">
      {Icon && (
        <Icon
          className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-brand-muted-foreground pointer-events-none"
          aria-hidden="true"
        />
      )}
      <input
        ref={ref}
        {...rest}
        className={clsx(
          "flex h-10 w-full rounded-lg border border-brand-border bg-white px-3 py-2 text-sm text-brand-fg shadow-sm transition-colors placeholder:text-brand-muted-foreground/70 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50",
          Icon && "pl-9",
          className
        )}
      />
    </div>
  );
});

FormInput.displayName = "FormInput";

export default FormInput;

