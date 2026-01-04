import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Login",
  description: "Welcome back to HoriZone. Log in to access your trips and wishlist.",
}

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
