import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-full border border-transparent bg-clip-padding text-sm font-semibold whitespace-nowrap transition-all duration-300 ease-out outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 active:translate-y-0 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-[0_6px_20px_rgba(217,108,157,0.22)] hover:-translate-y-0.5 hover:bg-[var(--primary-deep)] hover:shadow-[0_10px_24px_rgba(184,63,117,0.26)]",
        outline:
          "border-primary bg-background text-[#B83F75] hover:-translate-y-0.5 hover:bg-secondary hover:text-[#B83F75]",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-[#F9D8E6]",
        ghost:
          "text-foreground hover:bg-secondary hover:text-[#B83F75]",
        destructive:
          "bg-[#FDF2F6] text-destructive border-[#F2D9E4] hover:bg-secondary",
        link: "rounded-none text-[#B83F75] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 gap-2 px-6 py-2.5 text-[15px]",
        xs: "h-7 gap-1 px-3 text-xs",
        sm: "h-9 gap-1.5 px-4 text-sm",
        lg: "h-12 gap-2.5 px-7 text-base",
        icon: "size-11",
        "icon-sm": "size-9",
        "icon-lg": "size-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
