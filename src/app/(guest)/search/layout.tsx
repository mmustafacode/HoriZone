import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Search Stays",
  description: "Find the perfect place to stay from our curated list of premium properties.",
}

export default function SearchLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
