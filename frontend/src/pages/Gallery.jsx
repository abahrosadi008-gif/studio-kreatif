import React, { useMemo, useState } from "react";
import { challenges, loadProjects, toggleLike } from "@/mock";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart } from "lucide-react";

export default function Gallery() {
  const [version, setVersion] = useState(0); // trigger rerender after like
  const projects = useMemo(() => loadProjects(), [version]);

  const challengeMap = useMemo(() => Object.fromEntries(challenges.map((c) => [c.id, c])), []);

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold">Galeri Proyek Siswa</h2>
        <div className="text-xs text-gray-500">Interaksi: Like saja (tanpa komentar)</div>
      </div>

      {projects.length === 0 ? (
        <div className="rounded-md border p-4 text-sm text-gray-600">Belum ada kiriman. Yuk unggah karyamu di halaman Tantangan!</div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => {
            const ch = challengeMap[p.challengeId];
            return (
              <Card key={p.id} className="overflow-hidden">
                <img src={p.imageUrl} alt={p.title} className="h-44 w-full object-cover" />
                <CardContent>
                  <div className="mt-2 flex items-center justify-between">
                    <div className="text-sm font-semibold">{p.title}</div>
                    <Badge className={ch?.color === "teal" ? "bg-teal-600" : "bg-orange-500"}>{ch?.title || "Tantangan"}</Badge>
                  </div>
                  <div className="text-xs text-gray-600">oleh {p.author}</div>
                  <div className="mt-2 line-clamp-2 text-xs text-gray-600">{p.caption}</div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="text-xs text-gray-500">Suka: {p.likeCount || 0}</div>
                    <Button size="sm" variant="outline" onClick={() => { toggleLike(p.id); setVersion((v) => v + 1); }}>
                      <Heart className="mr-1 h-4 w-4" /> Suka
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}