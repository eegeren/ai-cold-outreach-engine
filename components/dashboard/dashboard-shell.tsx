import { Sidebar } from "@/components/dashboard/sidebar";
import { Topbar } from "@/components/dashboard/topbar";

type DashboardShellProps = {
  user: {
    name?: string | null;
    email?: string | null;
    companyName?: string | null;
  };
  children: React.ReactNode;
};

export function DashboardShell({ user, children }: DashboardShellProps) {
  return (
    <div className="container-shell grid gap-6 py-6 lg:grid-cols-[280px_1fr] xl:gap-8">
      <Sidebar />
      <div className="space-y-6">
        <Topbar user={user} />
        {children}
      </div>
    </div>
  );
}
