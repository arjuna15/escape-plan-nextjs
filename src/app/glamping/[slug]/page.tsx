import axiosClient from "@/lib/axios";
import { Glamping } from "@/types/api";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { BookingWidget } from "@/components/features/booking/BookingWidget";
import { WeatherWidget } from "@/components/features/weather/WeatherWidget";
import { AccessInfoBadge } from "@/components/features/glamping/AccessInfoBadge";

// Fetch data for the specific slug
async function getGlampingDetail(slug: string): Promise<Glamping | null> {
  try {
    const res = await axiosClient.get(`/api/glampings/${slug}`);
    return res.data.data;
  } catch (error) {
    return null;
  }
}

export default async function GlampingDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const glamping = await getGlampingDetail(slug);

  if (!glamping) {
    notFound();
  }

  return (
    <div className="min-h-screen pb-20">
      {/* Image Gallery (Simplified Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2 h-[400px] md:h-[500px]">
        <div className="md:col-span-2 relative h-full">
            <Image 
                src={glamping.thumbnail} 
                alt={glamping.name} 
                fill 
                className="object-cover"
                priority
            />
        </div>
        <div className="hidden md:grid md:col-span-2 grid-cols-2 gap-2 h-full">
            {glamping.images.slice(0, 4).map((img, idx) => (
                <div key={idx} className="relative h-full w-full">
                     <Image src={img} alt={`${glamping.name} ${idx}`} fill className="object-cover" />
                </div>
            ))}
        </div>
      </div>

      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-12">
            
            {/* Main Content */}
            <div className="flex-1 space-y-8">
                <div>
                    <div className="flex justify-between items-start">
                        <h1 className="text-3xl font-bold">{glamping.name}</h1>
                        <div className="flex items-center gap-1">
                             <span className="text-yellow-500 text-xl">★</span>
                             <span className="font-semibold text-lg">{glamping.rating}</span>
                        </div>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-3 mt-2">
                        <p className="text-muted-foreground flex items-center gap-2">
                            <span className="inline-block w-4 h-4 bg-gray-200 rounded-full"></span> 
                            {glamping.location}
                        </p>
                        {glamping.access_type && (
                            <AccessInfoBadge accessType={glamping.access_type} />
                        )}
                    </div>
                    
                    <div className="mt-6">
                        <WeatherWidget locationName={glamping.location} />
                    </div>
                </div>

                <div className="border-t border-b py-6">
                    <h2 className="text-xl font-semibold mb-4">About this place</h2>
                    <p className="text-gray-700 leading-relaxed">{glamping.description}</p>
                </div>

                <div>
                    <h2 className="text-xl font-semibold mb-4">What this place offers</h2>
                    <div className="grid grid-cols-2 gap-4">
                        {glamping.amenities.map((amenity, i) => (
                            <div key={i} className="flex items-center gap-2">
                                <Badge variant="outline">{amenity}</Badge>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Booking Sidebar */}
            <div className="md:w-[350px] flex-shrink-0">
                <BookingWidget 
                    glampingId={glamping.id}
                    units={glamping.units}
                    initialPrice={glamping.price}
                />
            </div>

        </div>
      </main>
    </div>
  );
}