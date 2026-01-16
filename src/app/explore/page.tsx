import axiosClient from "@/lib/axios";
import { Glamping } from "@/types/api";
import { GlampingCard } from "@/components/glamping/GlampingCard";
import { FilterBar } from "@/components/glamping/FilterBar";

// Server Action-like fetch (executed on server)
async function getGlampings(): Promise<Glamping[]> {
  try {
    // In a real scenario, use full URL for server-side fetch if baseURL is relative in axios
    // or ensure axiosClient is configured with absolute URL for SSR.
    // Assuming configured correctly.
    const res = await axiosClient.get('/api/glampings'); 
    return res.data.data || [];
  } catch (error) {
    console.error("Failed to fetch glampings:", error);
    return [];
  }
}

export default async function ExplorePage() {
  const glampings = await getGlampings();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero / Filter Section */}
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b">
        <div className="container mx-auto py-4 px-4">
           <FilterBar />
        </div>
      </div>

      <main className="container mx-auto py-8 px-4">
        <h1 className="text-2xl font-bold mb-6">Explore Nature Stays</h1>
        
        {glampings.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {glampings.map((spot) => (
              <GlampingCard key={spot.id} data={spot} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <h2 className="text-xl font-semibold text-muted-foreground">No glampings found</h2>
            <p>Try adjusting your filters or check back later.</p>
          </div>
        )}
      </main>
    </div>
  );
}