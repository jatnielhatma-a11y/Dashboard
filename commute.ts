import type { ReactNode } from "react";

type CardProps = {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  wide?: boolean;
};

export function Card({ title, icon, children, wide }: CardProps) {
  return (
    <section className={wide ? "card wide" : "card"}>
      <div className="card-title">
        {icon}
        <span>{title}</span>
      </div>
      {children}
    </section>
  );
}
