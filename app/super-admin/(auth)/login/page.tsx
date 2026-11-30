import { LoginShell } from "@/components/LoginShell";

export default function SuperAdminLoginPage() {
  return (
    <LoginShell
      role="super_admin"
      title="Kinbridge Super Admin"
      subtitle="Platform operations"
      redirectPath="/super-admin"
      demoEmail="owner@kinbridge.example"
      demoPassword="demo1234"
      resetType="super-admin"
    />
  );
}
