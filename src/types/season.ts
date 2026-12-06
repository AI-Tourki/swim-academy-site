export type Season = "winter" | "spring" | "summer";

export type SeasonItem = {
  id: Season;
  name: string;
  months: string;
  lessons: string;
  price: number;
  open: boolean;
  status: string;
  action: string;
};
