import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Sign Up",
  description: "Join HoriZone today to unlock exclusive deals and save your favorite stays.",
}

export default function SignupLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
