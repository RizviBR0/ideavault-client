import AuthForm from "@/components/AuthForm";
import art from "@/assets/signup.png";

export const metadata = { title: "IdeaVault - Sign Up" };

export default function Page() {
  return <AuthForm art={art} signup />;
}
