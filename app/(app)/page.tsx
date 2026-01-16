import CurrentBookCard from "@/components/CurrentBookCard"
import ReadingStatsCard from "@/components/ReadingStatsCard"

export default function Home() {
  return (

    <main className="max-w-3xl mx-auto px-10 py-10 space-y-8">
      
      <CurrentBookCard />
      <ReadingStatsCard />
    </main>
  )
}
