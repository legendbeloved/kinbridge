import { LoginShell } from "@/components/LoginShell";

export default function ParentLoginPage() {
  return (
    <LoginShell
      role="parent"
      title="Kinbridge Parent"
      subtitle="Log in with the credentials provided by Kinbridge Parent."
      redirectPath="/parent"
      demoEmail="imran.rahman@kinbridgedemoschool.example"
      demoPassword="demo1234"
      resetType="parent"
    />
  );
}
