import { getPortfolioItems } from "@/lib/portfolio";
import AdminNavbar from "@/components/admin/AdminNavbar";
import PortfolioTable from "@/components/admin/PortfolioTable";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const items = await getPortfolioItems();

  return (
    <>
      <AdminNavbar />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <PortfolioTable items={items} />
      </main>
    </>
  );
}
