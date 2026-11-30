import { LoginForm } from "@/components/LoginForm";

export default function ParentLoginPage() {
  return (
    <LoginForm
      roleLabel="Kinbridge Parent"
      expectedRole="parent"
      redirectPath="/parent"
      demoEmail="imran.rahman@kinbridgedemoschool.example"
      demoHint="demo1234"
    />
  );
}
