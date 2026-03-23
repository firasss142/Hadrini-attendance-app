import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { BottomNav } from "@/components/shared/bottom-nav";

export default async function EmployeeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, role")
    .eq("id", user.id)
    .single();

  if (!profile || profile.role === "admin") {
    redirect("/admin/dashboard");
  }

  return (
    <div className="flex min-h-screen flex-col bg-muted/30">
      <main className="flex-1 pb-20">{children}</main>
      <BottomNav />
    </div>
  );
}
