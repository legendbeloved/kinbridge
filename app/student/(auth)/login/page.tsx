import { LoginShell } from "@/components/LoginShell";

export default function StudentLoginPage() {
  return (
    <LoginShell
      role="student"
      title="Kinbridge Student"
      subtitle="Log in with the credentials provided by Kinbridge Student."
      redirectPath="/student"
      demoEmail="aisha.rahman@kinbridgedemoschool.example"
      demoPassword="demo1234"
      resetType="student"
    />
  );
}
