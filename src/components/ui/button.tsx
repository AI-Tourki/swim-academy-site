import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

// Mirrors the app's shadcn (base-nova) button. Two ways to use it:
//   <Button onClick={…}>Continue</Button>                      an action
//   <Link className={buttonVariants()} href="/en/book">Book</Link>  a link that looks like one
// size "touch" (44px) is the default: anything a parent taps on a phone.
const buttonStyles = cva(
  [
    "inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-transparent",
    "text-sm font-medium transition-all outline-none select-none active:translate-y-px",
    "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
    "disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/80",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)]",
        outline: "border-border bg-background text-foreground hover:bg-muted",
        ghost: "bg-transparent text-foreground hover:bg-muted",
        link: "bg-transparent text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-8 px-2.5",
        touch: "h-touch gap-2 rounded-xl px-4 text-base font-bold",
        icon: "size-touch rounded-xl [&_svg]:size-5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "touch",
    },
  },
);

// cva only concatenates, so "touch" would leave both font-medium and font-bold
// (and border-transparent + border-border) on the element, and the CSS file's
// order would pick the winner. cn() runs tailwind-merge: the later class wins.
export function buttonVariants(props?: VariantProps<typeof buttonStyles>): string {
  return cn(buttonStyles(props));
}

type ButtonProps = ComponentProps<"button"> & VariantProps<typeof buttonStyles>;

// type="button" by default: a bare <button> inside a <form> submits it, which is
// rarely what you want. Pass type="submit" when you do.
export function Button({ className, variant, size, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={cn(buttonStyles({ variant, size }), className)} {...props} />;
}
