type TimelineItem = {
  time: string;
  action: string;
};

type Props = {
  items: TimelineItem[];
};

export function Timeline({ items }: Props) {
  return (
    <div className="timeline">
      {items.map((item) => (
        <div key={`${item.time}-${item.action}`}>
          <b>{item.time}</b>
          <span>{item.action}</span>
        </div>
      ))}
    </div>
  );
}
