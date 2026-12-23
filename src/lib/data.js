export const USER_NAME = "Imam";

export const STATS = [
  { label: "Earned", value: "$8,420", note: "12.4%", trend: "up" },
  { label: "Open invoices", value: "7", note: "$2,150" },
  { label: "Projects", value: "12", note: "3 due soon" },
  { label: "Hours", value: "126h", note: "8.1%", trend: "up" },
];

// Monthly income in thousands of dollars (last 6 months, oldest first)
export const INCOME = [4.2, 4.0, 5.6, 5.9, 7.0, 8.42];

// tone: "red" | "amber" | "teal"
export const DUE_THIS_WEEK = [
  { title: "Brand site, Lumen", tone: "red" },
  { title: "Invoice #1042", tone: "amber" },
  { title: "App UI review", tone: "teal" },
];