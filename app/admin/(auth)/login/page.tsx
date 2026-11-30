import { LoginForm } from "@/components/LoginForm";

export default function AdminLoginPage() {
  return (
    <LoginForm
      roleLabel="Kinbridge Admin"
      expectedRole="school_admin"
      redirectPath="/admin"
      demoEmail="admin@kinbridgedemoschool.example"
      demoHint="demo1234"
    />
  );
}
