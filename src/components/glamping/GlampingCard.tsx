import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Glamping } from "@/types/api";

interface GlampingCardProps {
  data: Glamping;
}

export function GlampingCard({ data }: GlampingCardProps) {
  return (
    <Link href={`/glamping/${data.slug}`} className="group block h-full">
      <Card className="h-full overflow-hidden border-0 shadow-sm transition-all duration-300 hover:shadow-md bg-transparent">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-muted">
          <Image
            src={data.thumbnail}
            alt={data.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <Badge 
            variant="secondary" 
            className="absolute top-3 right-3 backdrop-blur-md bg-white/70 hover:bg-white/90 text-foreground"
          >
            {data.vibe}
          </Badge>
        </div>
        <CardHeader className="p-4 pb-0">
          <div className="flex justify-between items-start gap-2">
            <h3 className="font-semibold text-lg leading-tight group-hover:text-primary transition-colors">
              {data.name}
            </h3>
            <div className="flex items-center gap-1 text-sm font-medium">
              <span className="text-yellow-500">★</span>
              <span>{data.rating}</span>
            </div>
          </div>
          <p className="text-muted-foreground text-sm">{data.location}</p>
        </CardHeader>
        <CardContent className="p-4 pt-2">
          <div className="flex items-baseline gap-1">
            <span className="font-bold text-lg">Rp {data.price.toLocaleString('id-ID')}</span>
            <span className="text-muted-foreground text-sm">/ night</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
