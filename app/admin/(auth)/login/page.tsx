import { LoginShell } from "@/components/LoginShell";

export default function AdminLoginPage() {
  return (
    <LoginShell
      role="school_admin"
      title="Kinbridge Admin"
      subtitle="Log in with the credentials provided by Kinbridge Admin."
      redirectPath="/admin"
      demoEmail="admin@kinbridgedemoschool.example"
      demoPassword="demo1234"
      resetType="admin"
    />
  );
}
