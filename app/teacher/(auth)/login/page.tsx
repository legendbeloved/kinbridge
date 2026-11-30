import { LoginShell } from "@/components/LoginShell";

export default function TeacherLoginPage() {
  return (
    <LoginShell
      role="teacher"
      title="Kinbridge Teacher"
      subtitle="Log in with the credentials provided by Kinbridge Teacher."
      redirectPath="/teacher"
      demoEmail="rohan.mehta@kinbridgedemoschool.example"
      demoPassword="demo1234"
      resetType="teacher"
    />
  );
}
