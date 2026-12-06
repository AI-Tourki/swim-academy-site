import type { Dictionary } from "@/i18n/dictionaries/en";

// Slices of the dictionary the booking steps receive. Named once here so each
// step's props stay short.
export type BookingCopy = Dictionary["booking"];
export type GroupItem = Dictionary["groups"]["items"][number];
export type SeasonsCopy = Dictionary["seasons"];
export type DayOption = BookingCopy["schedule"]["days"][number];
