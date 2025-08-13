import React, { useEffect, useMemo, useState } from "react";
import { challenges, loadProjects, addProject } from "@/mock";
import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import { Image as ImageIcon } from "lucide-react";
import { ProjectsAPI } from "@/lib/api";

export default function Challenges() {
  const [activeId, setActiveId] = useState(challenges[0]?.id);
  const [title, setTitle] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [caption, setCaption] = useState("");
  const [serverItems, setServerItems] = useState([]);
  const [localVersion, setLocalVersion] = useState(0); // rerender local list
  const auth = useAuth();

  const active = useMemo(() => challenges.find((c) => c.id === activeId), [activeId]);
  const localSubmissions = useMemo(
    () => loadProjects().filter((p) => p.challengeId === activeId),
    [activeId, localVersion]
  );

  const useServer = !!auth?.user;

  const loadServer = async () => {
    if (!useServer) return;
    try {
      const res = await ProjectsAPI.list({ challengeId: activeId });
      setServerItems(res.items);
    } catch (e) {}
  };

  useEffect(() => {
    loadServer();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeId, auth?.user]);

  const submit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !imageUrl.trim()) {
      toast({ title: "Lengkapi data", description: "Judul dan URL gambar wajib diisi." });
      return;
    }
    if (!/^https?:\/\//i.test(imageUrl)) {
      toast({ title: "URL tidak valid", description: "Gunakan tautan http/https yang dapat diakses." });
      return;
    }

    if (useServer) {
      try {
        await ProjectsAPI.create({ challengeId: activeId, title: title.trim(), imageUrl: imageUrl.trim(), caption: caption.trim() });
        toast({ title: "Berhasil dikirim", description: "Karyamu tampil di daftar." });
        setTitle("");
        setImageUrl("");
        setCaption("");
        loadServer();
        return;
      } catch (e) {
        toast({ title: "Gagal kirim ke server", description: "Coba lagi atau masuk terlebih dahulu." });
      }
    }

    // local fallback
    addProject({ challengeId: activeId, title: title.trim(), imageUrl: imageUrl.trim(), caption: caption.trim(), author: auth?.user?.email || "Anonim" });
    setTitle("");
    setImageUrl("");
    setCaption("");
    setLocalVersion((v) => v + 1); // refresh list immediately
    toast({ title: "Berhasil (lokal)", description: "Karyamu tersimpan di perangkat ini." });
  };

  const submissions = useServer ? serverItems : localSubmissions;

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold">Tantangan Mingguan</h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="space-y-3 md:col-span-1">
          {challenges.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveId(c.id)}
              className={`w-full rounded-lg border p-3 text-left transition ${
                activeId === c.id ? "border-teal-600 bg-teal-50" : "hover:bg-gray-50"
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-gray-500">{c.week}</div>
                  <div className="font-semibold">{c.title}</div>
                </div>
                <Badge className={c.color === "teal" ? "bg-teal-600" : "bg-orange-500"}>Aktif</Badge>
              </div>
              <div className="mt-1 text-xs text-gray-600">{c.brief}</div>
            </button>
          ))}
        </div>

        <div className="md:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                {active?.title} <Badge className={active?.color === "teal" ? "bg-teal-600" : "bg-orange-500"}>{active?.week}</Badge>
              </CardTitle>
              <CardDescription>{active?.brief}</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc pl-5 text-sm text-gray-600">
                {(active?.tips || []).map((t, i) => <li key={i}>{t}</li>)}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2"><ImageIcon className="text-orange-600" /> Kirim Karyamu (Foto URL)</CardTitle>
            </CardHeader>
            <CardContent>
              <form className="space-y-3" onSubmit={submit}>
                <div>
                  <label className="mb-1 block text-sm">Judul</label>
                  <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Contoh: Senja di Lapangan" />
                </div>
                <div>
                  <label className="mb-1 block text-sm">URL Gambar</label>
                  <Input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="https://...jpg" />
                </div>
                <div>
                  <label className="mb-1 block text-sm">Caption (opsional)</label>
                  <Textarea value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="Ceritakan proses memotretmu..." />
                </div>
                <Button className="bg-teal-600 hover:bg-teal-700">Kirim</Button>
                <div className="text-xs text-gray-500">Catatan: Saat ini kiriman auto tampil tanpa moderasi. Filter kasar AI akan ditambahkan nanti.</div>
              </form>
            </CardContent>
          </Card>

          {submissions.length > 0 && (
            <div className="grid gap-4 sm:grid-cols-2">
              {submissions.map((p) => (
                <Card key={p.id || p._id} className="overflow-hidden">
                  <img src={p.imageUrl} alt={p.title} className="h-48 w-full object-cover" />
                  <CardContent>
                    <div className="mt-2 text-sm font-semibold">{p.title}</div>
                    <div className="text-xs text-gray-600">oleh {p.authorName || p.author}</div>
                    <div className="mt-2 text-xs text-gray-600">{p.caption}</div>
                    <div className="mt-3 text-xs text-gray-500">Suka: {p.likeCount || 0}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}