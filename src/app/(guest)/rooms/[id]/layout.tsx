import { Metadata } from "next"

// Mock Data for Metadata
const MOCK_TITLE = "Alpine Luxury Chalet" 

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  return {
    title: `${MOCK_TITLE} | Vacation Rental`,
    description: "Stay at this beautiful Alpine Luxury Chalet in Zermatt, Switzerland.",
  }
}

export default function RoomLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
