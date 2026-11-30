import { LoginForm } from "@/components/LoginForm";

export default function SuperAdminLoginPage() {
  return (
    <LoginForm
      roleLabel="Kinbridge Super Admin"
      expectedRole="super_admin"
      redirectPath="/super-admin"
      demoEmail="owner@kinbridge.example"
      demoHint="demo1234"
    />
  );
}
