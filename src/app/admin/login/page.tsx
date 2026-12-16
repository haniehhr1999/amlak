import { LoginForm } from "@/components/admin/LoginForm";

export const instant = false;
export const metadata = { title: "ورود مدیر" };

type Props = { searchParams: Promise<{ next?: string }> };

export default async function AdminLoginPage({ searchParams }: Props) {
  const sp = await searchParams;
  return (
    <div className="flex min-h-screen items-center justify-center bg-primary p-4">
      <div className="w-full max-w-md rounded-2xl bg-surface p-8 shadow-xl">
        <h1 className="text-2xl font-bold text-primary">ورود به پنل آملک</h1>
        <p className="mt-2 text-sm text-muted">حساب مدیر سایت</p>
        <div className="mt-6">
          <LoginForm next={sp.next ?? "/admin"} />
        </div>
      </div>
    </div>
  );
}