import React from "react";
import { Link } from "react-router-dom";
import { Camera, Film, Sparkles, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-10 border-b bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-teal-600" />
            <span className="font-semibold">Studio Kreatif SMP</span>
          </Link>
          <nav className="flex items-center gap-3">
            <Link to="/learn" className="text-sm text-gray-700 hover:text-teal-700">Belajar</Link>
            <Link to="/tutor" className="text-sm text-gray-700 hover:text-teal-700">AI Tutor</Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <section className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <Badge className="bg-orange-500 hover:bg-orange-600">Untuk Anak SMP</Badge>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight text-gray-900">
              Belajar Fotografi &amp; Videografi jadi Seru dan Interaktif
            </h1>
            <p className="mt-3 text-gray-600">
              Modul singkat, ilustrasi sederhana, kuis ringan, dan AI Tutor yang ramah.
              Mulai petualangan kreatifmu hari ini!
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/learn">
                <Button className="bg-teal-600 hover:bg-teal-700">
                  Mulai Belajar <ArrowRight className="ml-1" />
                </Button>
              </Link>
              <Link to="/tutor">
                <Button variant="secondary" className="bg-orange-500 text-white hover:bg-orange-600">
                  Coba AI Tutor
                </Button>
              </Link>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-teal-100 hover:shadow-md transition">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-teal-700"><Camera /> Dasar Foto</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-gray-600">
                Kenali Aperture, Shutter Speed, dan ISO dengan contoh yang mudah.
              </CardContent>
            </Card>
            <Card className="border-orange-100 hover:shadow-md transition">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-orange-600"><Film /> Videografi</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-gray-600">
                Pelajari jenis shot, framing, dan gerakan kamera untuk video kece.
              </CardContent>
            </Card>
            <Card className="border-teal-100 hover:shadow-md transition">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-teal-700"><Sparkles /> Kuis Interaktif</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-gray-600">
                Uji pemahamanmu dengan soal pilihan ganda dan penjelasan.
              </CardContent>
            </Card>
            <Card className="border-orange-100 hover:shadow-md transition">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-orange-600"><Sparkles /> AI Tutor</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-gray-600">
                Tanyakan apa saja, dapatkan tips cepat dan ramah.
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <footer className="border-t py-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Studio Kreatif SMP
      </footer>
    </div>
  );
}