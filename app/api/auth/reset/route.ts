import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json(
        { error: "Email is required" },
        { status: 400 }
      );
    }

    // In a real app, this would:
    // 1. Validate the email exists in the database
    // 2. Generate a reset token
    // 3. Send a password reset link via email
    // 4. Return a success message

    // For demo mode, we'll just return a success message
    // and show the user what to do next
    return NextResponse.json(
      { 
        success: true, 
        message: "Password reset link sent to your email",
        demoMode: true,
        resetInstructions: "Use password: demo1234 or check your email for a real reset link"
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Password reset error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}