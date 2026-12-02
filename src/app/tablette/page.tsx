import { TabletDashboard } from "@/components/TabletDashboard";

export const metadata = {
  title: "Tablette salon · AirMax",
  description: "Tableau de bord des rendez-vous AirMax Coiffure",
  robots: { index: false, follow: false },
};

export default function TablettePage() {
  return <TabletDashboard />;
}
