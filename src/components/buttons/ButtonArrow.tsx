"use client";

import { ArrowRight } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type ButtonArrowVariant = "primary" | "secondary" | "difference";

const containerVariants: Record<ButtonArrowVariant, string> = {
  primary: "bg-primary text-primary-foreground",
  secondary: "bg-secondary text-secondary-foreground",
  difference: "border border-current bg-transparent text-current",
};

const badgeVariants: Record<ButtonArrowVariant, string> = {
  primary: "bg-secondary text-secondary-foreground",
  secondary: "bg-primary text-primary-foreground",
  difference: "bg-current text-black",
};

export const buttonArrowBaseClasses =
  "group inline-flex min-h-11 items-center justify-between gap-4 rounded-[var(--radius-button)] pl-6 pr-3.5 py-2 font-mono [font-stretch:125%] text-[length:var(--text-label)] font-semibold uppercase leading-[1.2] tracking-[0.14em] cursor-pointer focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-current";

export function ButtonArrowContent({
  text,
  variant = "primary",
  disabled = false,
  badgeClassName,
  labelClassName,
}: {
  text: string;
  variant?: ButtonArrowVariant;
  disabled?: boolean;
  badgeClassName?: string;
  labelClassName?: string;
}) {
  return (
    <>
      <span
        className={cn(
          "min-w-0 whitespace-normal text-center",
          !disabled &&
            "md:transition-transform md:duration-300 md:ease-out md:group-hover:translate-x-2 rtl:md:group-hover:-translate-x-2 md:group-focus-visible:translate-x-2 rtl:md:group-focus-visible:-translate-x-2",
          labelClassName,
        )}
      >
        {text}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "flex size-5 shrink-0 items-center justify-center rounded-full",
          !disabled &&
            "md:transition-all md:duration-300 md:ease-out md:group-hover:scale-[0.2] md:group-hover:rotate-90 md:group-focus-visible:scale-[0.2] md:group-focus-visible:rotate-90",
          badgeVariants[variant],
          badgeClassName,
        )}
      >
        <ArrowRight
          className={cn(
            "size-3 rtl:rotate-180",
            !disabled &&
              "md:transition-opacity md:duration-700 md:group-hover:opacity-0 md:group-focus-visible:opacity-0",
          )}
        />
      </span>
    </>
  );
}

interface ButtonArrowProps {
  text?: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  variant?: ButtonArrowVariant;
  ariaLabel?: string;
  target?: string;
  rel?: string;
  className?: string;
  badgeClassName?: string;
  labelClassName?: string;
}

const ButtonArrow = ({
  text = "Get started",
  href,
  onClick,
  type,
  disabled,
  variant = "primary",
  ariaLabel,
  target,
  rel,
  className = "",
  badgeClassName,
  labelClassName,
}: ButtonArrowProps) => {
  const classes = cn(
    buttonArrowBaseClasses,
    containerVariants[variant],
    disabled && "cursor-default opacity-80",
    className,
  );

  if (type || !href) {
    return (
      <button
        type={type ?? "button"}
        onClick={onClick}
        disabled={disabled}
        aria-label={ariaLabel}
        className={classes}
      >
        <ButtonArrowContent
          text={text}
          variant={variant}
          disabled={disabled}
          badgeClassName={badgeClassName}
          labelClassName={labelClassName}
        />
      </button>
    );
  }

  return (
    <a
      href={href}
      onClick={onClick}
      aria-label={ariaLabel}
      target={target}
      rel={rel}
      className={classes}
    >
      <ButtonArrowContent
        text={text}
        variant={variant}
        disabled={disabled}
        badgeClassName={badgeClassName}
        labelClassName={labelClassName}
      />
    </a>
  );
};

export default ButtonArrow;
