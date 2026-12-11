import { CalendarClock, Users } from "lucide-react";

export const TechnicianRoutes = [
  {
    title: "Services & Power Management",
    items: [
      {
        title: "Assignments",
        url: "/dashboard/technician/technician-assignments",
        icon: Users,
      },
      {
        title: "All Outages",
        url: "/dashboard/outages",
        icon: CalendarClock,
      },
    ],
  },
];
