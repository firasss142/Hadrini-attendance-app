import { createClient } from "@/lib/supabase/server";

export const metadata = {
  title: "Dashboard",
};

export default async function EmployeeDashboard() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user!.id)
    .single();

  return (
    <div className="px-4 pt-6">
      <h1 className="text-xl font-semibold">
        Good morning, {profile?.full_name ?? "there"}
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Your attendance dashboard
      </p>
    </div>
  );
}
