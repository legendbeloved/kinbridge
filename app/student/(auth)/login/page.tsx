import { LoginForm } from "@/components/LoginForm";

export default function StudentLoginPage() {
  return (
    <LoginForm
      roleLabel="Kinbridge Student"
      expectedRole="student"
      redirectPath="/student"
      demoEmail="aisha.rahman@kinbridgedemoschool.example"
      demoHint="demo1234"
    />
  );
}
