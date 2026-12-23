import AuthForm from "@/components/AuthForm";
import art from "@/assets/login.png";

export const metadata = { title: "IdeaVault - Login" };

export default function Page() {
  return <AuthForm art={art} />;
}
