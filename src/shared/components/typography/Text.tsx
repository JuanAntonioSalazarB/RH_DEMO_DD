import clsx from "clsx";
import React from "react";

type Props = {
  children: React.ReactNode;
  variant?: "body" | "muted" | "caption" | "small";
  className?: string;
  as?: "p" | "span" | "div";
};

export default function Text({
  children,
  variant = "body",
  className,
  as: Tag = "p",
}: Props) {
  const variantMap = {
    body: "text-sm text-slate-800 dark:text-slate-200 leading-relaxed",
    muted: "text-sm text-slate-500 dark:text-slate-400 leading-relaxed",
    caption: "text-xs text-slate-500 dark:text-slate-400",
    small: "text-xs font-medium text-slate-700 dark:text-slate-300",
  };

  return (
    <Tag className={clsx(variantMap[variant], className)}>
      {children}
    </Tag>
  );
}
