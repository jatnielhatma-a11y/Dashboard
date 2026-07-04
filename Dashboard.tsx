import { Card } from "./Card";

type MetricCardProps = {
  title: string;
  value: string;
  detail: string;
  icon?: React.ReactNode;
};

export function MetricCard({ title, value, detail, icon }: MetricCardProps) {
  return (
    <Card title={title} icon={icon}>
      <h2>{value}</h2>
      <p>{detail}</p>
    </Card>
  );
}
