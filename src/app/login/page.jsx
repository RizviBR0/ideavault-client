import AuthForm from "@/components/AuthForm";
import art from "@/assets/login.png";

export const metadata = { title: "IdeaVault - Login" };

export default async function Page({ searchParams }) {
  return <AuthForm destination={(await searchParams).next} art={art} />;
}
