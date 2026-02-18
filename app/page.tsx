import ProfileCard from "@/components/ProfileCard"

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-8">
      <section className="grid grid-cols-1 gap-10 sm:grid-cols-2">
        
        <ProfileCard
          name="Camila Prado"
          role="Personal Trainer"
          price="$120"
          hours="12"
          avatar="/camila.jpg"
          headerImage="/trainer-header.jpg"
          dark
        />

        <ProfileCard
          name="Carlos Taquez"
          role="Creative Developer"
          price="$199"
          hours="24"
          avatar="/carlos.jpg"
          headerImage="/developer-header.jpg"
        />

      </section>
    </main>
  )
}


