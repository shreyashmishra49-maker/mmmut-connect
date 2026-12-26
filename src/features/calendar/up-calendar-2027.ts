/**
 * Official Uttar Pradesh 2027 Calendar & Holidays data.
 * Transcribed directly from the attached 12-page PDF
 * (Uttar Pradesh Government notification dated 17 November 2026).
 */
export type UpHolidayKind =
  | "public"
  | "restricted"
  | "state_office"
  | "bank";

export interface UpHolidayItem {
  day: number;
  name: string;
  label: string;
  kind: UpHolidayKind;
}

export interface UpCalendarMonth {
  index: number; // 0 = January .. 11 = December
  monthName: string;
  shortName: string;
  pageLabel: string;
  year: number;
  daysInMonth: number;
  startWeekday: number; // 0 = Sun .. 6 = Sat
  holidays: readonly UpHolidayItem[];
}

export const UP_HOLIDAY_KIND_LABELS: Record<UpHolidayKind, string> = {
  public: "Public holiday",
  restricted: "Restricted holiday",
  state_office: "State office holiday",
  bank: "Banks/treasuries only",
};

export const UP_CALENDAR_2027_FOOTNOTE =
  "* Moon-sighting dates are subject to change. Local district holidays may be notified separately.";

export const UP_CALENDAR_2027_SOURCE =
  "Based on Uttar Pradesh Government notification dated 17 November 2026.";

export const UP_CALENDAR_2027: readonly UpCalendarMonth[] = [
  {
    index: 0,
    monthName: "January",
    shortName: "Jan",
    pageLabel: "01 / 12",
    year: 2027,
    daysInMonth: 31,
    startWeekday: 5, // Friday
    holidays: [
      { day: 1, name: "New Year's Day", label: "Restricted holiday", kind: "restricted" },
      { day: 14, name: "Makar Sankranti", label: "Public holiday", kind: "public" },
      { day: 15, name: "Guru Gobind Singh Jayanti", label: "State office holiday", kind: "state_office" },
      { day: 24, name: "Shab-e-Barat / Karpoori Thakur Jayanti", label: "Restricted holiday", kind: "restricted" },
      { day: 26, name: "Republic Day", label: "Public holiday", kind: "public" },
    ],
  },
  {
    index: 1,
    monthName: "February",
    shortName: "Feb",
    pageLabel: "02 / 12",
    year: 2027,
    daysInMonth: 28,
    startWeekday: 1, // Monday
    holidays: [
      { day: 11, name: "Vasant Panchami", label: "Restricted holiday", kind: "restricted" },
      { day: 20, name: "Sant Ravidas Jayanti", label: "Public holiday", kind: "public" },
    ],
  },
  {
    index: 2,
    monthName: "March",
    shortName: "Mar",
    pageLabel: "03 / 12",
    year: 2027,
    daysInMonth: 31,
    startWeekday: 1, // Monday
    holidays: [
      { day: 5, name: "Jumat-ul-Vida", label: "Restricted holiday", kind: "restricted" },
      { day: 6, name: "Maha Shivratri", label: "Public holiday", kind: "public" },
      { day: 10, name: "Eid-ul-Fitr*", label: "Public holiday", kind: "public" },
      { day: 11, name: "Eid-ul-Fitr*", label: "Restricted holiday", kind: "restricted" },
      { day: 22, name: "Holika Dahan", label: "Public holiday", kind: "public" },
      { day: 23, name: "Holi", label: "Public holiday", kind: "public" },
      { day: 24, name: "Holi", label: "Restricted holiday", kind: "restricted" },
      { day: 26, name: "Good Friday", label: "Public holiday", kind: "public" },
      { day: 27, name: "Easter Saturday", label: "Restricted holiday", kind: "restricted" },
      { day: 29, name: "Easter Monday", label: "Restricted holiday", kind: "restricted" },
    ],
  },
  {
    index: 3,
    monthName: "April",
    shortName: "Apr",
    pageLabel: "04 / 12",
    year: 2027,
    daysInMonth: 30,
    startWeekday: 4, // Thursday
    holidays: [
      { day: 1, name: "Bank annual closing", label: "Banks/treasuries only", kind: "bank" },
      { day: 5, name: "Maharaja Nishad Raj Jayanti", label: "Restricted holiday", kind: "restricted" },
      { day: 7, name: "Cheti Chand", label: "Restricted holiday", kind: "restricted" },
      { day: 14, name: "Ambedkar Jayanti", label: "Public holiday", kind: "public" },
      { day: 15, name: "Ram Navami", label: "Public holiday", kind: "public" },
      { day: 17, name: "Chandra Shekhar Jayanti", label: "Restricted holiday", kind: "restricted" },
      { day: 19, name: "Mahavir Jayanti", label: "Public holiday", kind: "public" },
    ],
  },
  {
    index: 4,
    monthName: "May",
    shortName: "May",
    pageLabel: "05 / 12",
    year: 2027,
    daysInMonth: 31,
    startWeekday: 6, // Saturday
    holidays: [
      { day: 8, name: "Parshuram Jayanti", label: "Restricted holiday", kind: "restricted" },
      { day: 9, name: "Maharana Pratap Jayanti", label: "Restricted holiday", kind: "restricted" },
      { day: 17, name: "Bakrid*", label: "Public holiday", kind: "public" },
      { day: 18, name: "Bakrid*", label: "Restricted holiday", kind: "restricted" },
      { day: 20, name: "Buddha Purnima", label: "Public holiday", kind: "public" },
    ],
  },
  {
    index: 5,
    monthName: "June",
    shortName: "Jun",
    pageLabel: "06 / 12",
    year: 2027,
    daysInMonth: 30,
    startWeekday: 2, // Tuesday
    holidays: [
      { day: 15, name: "Muharram*", label: "Restricted holiday", kind: "restricted" },
      { day: 16, name: "Muharram*", label: "Public holiday", kind: "public" },
    ],
  },
  {
    index: 6,
    monthName: "July",
    shortName: "Jul",
    pageLabel: "07 / 12",
    year: 2027,
    daysInMonth: 31,
    startWeekday: 4, // Thursday
    holidays: [
      { day: 25, name: "Chehlum*", label: "Restricted holiday", kind: "restricted" },
    ],
  },
  {
    index: 7,
    monthName: "August",
    shortName: "Aug",
    pageLabel: "08 / 12",
    year: 2027,
    daysInMonth: 31,
    startWeekday: 0, // Sunday
    holidays: [
      { day: 15, name: "Independence Day / Eid-e-Milad*", label: "Public holiday", kind: "public" },
      { day: 17, name: "Raksha Bandhan", label: "Public holiday", kind: "public" },
      { day: 24, name: "Janmashtami", label: "Public holiday", kind: "public" },
    ],
  },
  {
    index: 8,
    monthName: "September",
    shortName: "Sep",
    pageLabel: "09 / 12",
    year: 2027,
    daysInMonth: 30,
    startWeekday: 3, // Wednesday
    holidays: [
      { day: 14, name: "Anant Chaturdashi", label: "Restricted holiday", kind: "restricted" },
      { day: 17, name: "Vishwakarma Puja", label: "Restricted holiday", kind: "restricted" },
      { day: 30, name: "Maharaja Agrasen Jayanti", label: "Restricted holiday", kind: "restricted" },
    ],
  },
  {
    index: 9,
    monthName: "October",
    shortName: "Oct",
    pageLabel: "10 / 12",
    year: 2027,
    daysInMonth: 31,
    startWeekday: 5, // Friday
    holidays: [
      { day: 2, name: "Gandhi Jayanti", label: "Public holiday", kind: "public" },
      { day: 7, name: "Maha Ashtami", label: "Restricted holiday", kind: "restricted" },
      { day: 8, name: "Mahanavami", label: "Public holiday", kind: "public" },
      { day: 9, name: "Vijayadashami", label: "Public holiday", kind: "public" },
      { day: 15, name: "Maharishi Valmiki Jayanti", label: "Public holiday", kind: "public" },
      { day: 28, name: "Naraka Chaturdashi", label: "Restricted holiday", kind: "restricted" },
      { day: 29, name: "Diwali", label: "Public holiday", kind: "public" },
      { day: 30, name: "Govardhan Puja", label: "Public holiday", kind: "public" },
      { day: 31, name: "Bhai Dooj / Chitragupta Jayanti", label: "Public holiday", kind: "public" },
    ],
  },
  {
    index: 10,
    monthName: "November",
    shortName: "Nov",
    pageLabel: "11 / 12",
    year: 2027,
    daysInMonth: 30,
    startWeekday: 1, // Monday
    holidays: [
      { day: 4, name: "Chhath Puja", label: "Restricted holiday", kind: "restricted" },
      { day: 14, name: "Guru Nanak Jayanti / Kartik Purnima", label: "Public holiday", kind: "public" },
      { day: 16, name: "Veerangana Uda Devi Martyrdom Day", label: "Restricted holiday", kind: "restricted" },
      { day: 24, name: "Guru Tegh Bahadur Shaheedi Diwas", label: "State office holiday", kind: "state_office" },
    ],
  },
  {
    index: 11,
    monthName: "December",
    shortName: "Dec",
    pageLabel: "12 / 12",
    year: 2027,
    daysInMonth: 31,
    startWeekday: 3, // Wednesday
    holidays: [
      { day: 5, name: "Khwaja Moinuddin Chishti Urs*", label: "Restricted holiday", kind: "restricted" },
      { day: 12, name: "Hazrat Ali's Birthday*", label: "Public holiday", kind: "public" },
      { day: 23, name: "Chaudhary Charan Singh Jayanti", label: "Restricted holiday", kind: "restricted" },
      { day: 24, name: "Christmas Eve", label: "Restricted holiday", kind: "restricted" },
      { day: 25, name: "Christmas Day", label: "Public holiday", kind: "public" },
    ],
  },
] as const;
