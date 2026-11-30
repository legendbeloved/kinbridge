import { LoginForm } from "@/components/LoginForm";

export default function TeacherLoginPage() {
  return (
    <LoginForm
      roleLabel="Kinbridge Teacher"
      expectedRole="teacher"
      redirectPath="/teacher"
      demoEmail="rohan.mehta@kinbridgedemoschool.example"
      demoHint="demo1234"
    />
  );
}
