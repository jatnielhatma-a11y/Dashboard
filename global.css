import type { RosterItem } from "../data/mockRoster";

type Props = {
  items: RosterItem[];
  onSelectCode: (code: string) => void;
};

export function RosterTable({ items, onSelectCode }: Props) {
  return (
    <div className="table">
      <div className="row head">
        <span>Date</span>
        <span>Duty</span>
        <span>Time</span>
        <span>Code</span>
        <span>Description</span>
      </div>
      {items.map((item) => (
        <div className="row" key={`${item.date}-${item.code}`}>
          <span>{item.date}</span>
          <span>{item.type}</span>
          <span>{item.time}</span>
          <button className="code" onClick={() => onSelectCode(item.code)}>
            {item.code}
          </button>
          <span>{item.description}</span>
        </div>
      ))}
    </div>
  );
}
