export type RosterStatus = "work" | "off" | "vacation";

export type RosterItem = {
  date: string;
  type: string;
  time: string;
  code: string;
  description: string;
  status: RosterStatus;
};

export const mockRoster: RosterItem[] = [
  { date: "Sat 4 Jul", type: "Late Shift", time: "15:00–23:05", code: "360H", description: "Oost Mcn", status: "work" },
  { date: "Sun 5 Jul", type: "Late Shift", time: "15:00–23:05", code: "362A", description: "Asd - Flevo Mcn", status: "work" },
  { date: "Mon 6 Jul", type: "Late Shift", time: "15:00–23:05", code: "368E", description: "Zuid Mcn", status: "work" },
  { date: "Tue 7 Jul", type: "OFF Day", time: "All day", code: "--", description: "No duty assigned", status: "off" },
  { date: "Wed 8 Jul", type: "OFF Day", time: "All day", code: "--", description: "No duty assigned", status: "off" },
  { date: "Thu 9 Jul", type: "OFF Day", time: "All day", code: "R", description: "Rest Day", status: "off" },
  { date: "Fri 10 Jul", type: "Night Shift", time: "23:00–07:05", code: "382G", description: "Asd - NH Mcn", status: "work" },
  { date: "Sat 11 Jul", type: "Night Shift", time: "23:00–07:05", code: "385U", description: "Noord + Oost Hc", status: "work" },
  { date: "Sun 12 Jul", type: "Night Shift", time: "23:00–07:05", code: "386N", description: "Noord + Oost Mcn", status: "work" }
];
