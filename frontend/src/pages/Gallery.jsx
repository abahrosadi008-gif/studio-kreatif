import React, { useEffect, useMemo, useState } from "react";
import { challenges, loadProjects, toggleLike, loadLikes } from "@/mock";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { ProjectsAPI } from "@/lib/api";

export default function Gallery() {
  const auth = useAuth();
  const useServer = !!auth?.user;
  const [version, setVersion] = useState(0); // trigger rerender after like or submit
  const [server, setServer] = useState({ items: [], total: 0 });

  const makeLocalList = () => {
    const likeSet = loadLikes();
    return loadProjects().map((p) => ({ ...p, liked: likeSet.has(p.id) }));
  };

  const localProjects = useMemo(() => makeLocalList(), [version]);
  const challengeMap = useMemo(() => Object.fromEntries(challenges.map((c) => [c.id, c])), []);

  const loadServer = async () => {
    if (!useServer) return;
    try {
      const res = await ProjectsAPI.list({});
      setServer(res);
    } catch (e) {}
  };

  useEffect(() => {
    loadServer();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auth?.user]);

  const projects = useServer ? server.items : localProjects;

  const doLike = async (id) => {
    if (useServer) {
      try {
        const idx = projects.findIndex((x) => (x.id === id));
        if (idx < 0) return;
        const item = projects[idx];
        if (item.liked) {
          const res = await ProjectsAPI.unlike(id);
          projects[idx] = { ...item, liked: false, likeCount: res.likeCount };
        } else {
          const res = await ProjectsAPI.like(id);
          projects[idx] = { ...item, liked: true, likeCount: res.likeCount };
        }
        setServer({ ...server, items: [...projects] });
      } catch (e) {}
      return;
    }
    toggleLike(id);
    setVersion((v) => v + 1); // recompute from localStorage including liked state
  };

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
              <Card key={p.id || p._id} className="overflow-hidden">
                <img src={p.imageUrl} alt={p.title} className="h-44 w-full object-cover" />
                <CardContent>
                  <div className="mt-2 flex items-center justify-between">
                    <div className="text-sm font-semibold">{p.title}</div>
                    <Badge className={ch?.color === "teal" ? "bg-teal-600" : "bg-orange-500"}>{ch?.title || "Tantangan"}</Badge>
                  </div>
                  <div className="text-xs text-gray-600">oleh {p.authorName || p.author}</div>
                  <div className="mt-2 line-clamp-2 text-xs text-gray-600">{p.caption}</div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="text-xs text-gray-500">Suka: {p.likeCount || 0}</div>
                    <Button
                      size="sm"
                      variant={p.liked ? "default" : "outline"}
                      className={p.liked ? "bg-orange-500 hover:bg-orange-600 text-white" : ""}
                      onClick={() => doLike(p.id || p._id)}
                    >
                      <Heart className="mr-1 h-4 w-4" /> {p.liked ? "Disukai" : "Suka"}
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