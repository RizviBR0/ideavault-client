import AuthForm from "@/components/AuthForm";
import art from "@/assets/signup.png";

export const metadata = { title: "IdeaVault - Sign Up" };

export default async function Page({ searchParams }) {
  return <AuthForm destination={(await searchParams).next} art={art} signup />;
}
