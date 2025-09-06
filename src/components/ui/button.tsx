import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-semibold transition-[color,box-shadow] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        "primary-filled":
          "bg-primary-300 hover:bg-primary-400 text-primary-950 rounded-3xl disabled:bg-primary-300 disabled:text-primary-950",
        "primary-outlined":
          "bg-transparent border-1 border-primary-700 text-primary-700 rounded-3xl hover:text-primary-600 hover:border-primary-600",
        "primary-text":
          "bg-transparent text-primary-700 hover:text-primary-600",
        "primary-tonal":
          "bg-primary-50 text-primary-800 hover:bg-primary-100 rounded-3xl",

        "neutral-filled":
          "bg-secondary-300 text-secondary-900 hover:bg-secondary-400 rounded-3xl disabled:bg-secondary-300",
        "neutral-outlined":
          "bg-transparent border-1 border-secondary-700 text-secondary-700 rounded-3xl hover:text-secondary-600 hover:border-secondary-600 hover:bg-secondary-25",
        "neutral-text":
          "bg-transparent text-secondary-700 hover:text-secondary-600",
        "neutral-tonal":
          "bg-secondary-50 text-secondary-700 hover:bg-secondary-100 rounded-3xl",

        "red-filled":
          "bg-error-500 hover:bg-error-700 text-white focus-visible:ring-error/20 dark:focus-visible:ring-error/40 rounded-3xl",
        "red-outlined":
          "bg-transparent border-1 border-error-500 text-error-500 hover:text-error-700 hover:border-error-700 rounded-3xl",
        "red-text": "bg-transparent text-error-500 hover:text-error-700",
        "red-tonal":
          "bg-error-50 text-error-500 hover:bg-error-100 hover:text-error-700 rounded-3xl",

        default: "bg-primary text-black shadow-xs hover:bg-primary-dark",
        destructive:
          "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40",
        outline:
          "border border-input bg-transparent shadow-xs hover:border-primary-dark hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80",
        ghost: "hover:bg-neutral-10 hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-3xl px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-3xl px-6 has-[>svg]:px-4",
        icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "primary-filled",
      size: "default",
    },
  }
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button };
