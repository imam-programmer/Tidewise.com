export const STAGES = [
  { id: "todo", label: "To do" },
  { id: "progress", label: "In progress" },
  { id: "done", label: "Done" },
];

// tag: "Design" | "App" | "Web", progress: 0-100 (optional)
export const INITIAL_PROJECTS = [
  { id: "p1", title: "Pricing page", tag: "Design", status: "todo", progress: 10 },
  { id: "p2", title: "Portfolio refresh", tag: "Web", status: "todo" },
  { id: "p3", title: "Booking flow", tag: "App", status: "progress", progress: 60 },
  { id: "p4", title: "Lumen homepage", tag: "Web", status: "progress", progress: 80 },
  { id: "p5", title: "Logo set", tag: "Design", status: "done" },
  { id: "p6", title: "Onboarding", tag: "App", status: "done" },
];