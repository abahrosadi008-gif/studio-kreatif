import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

export default function AuthPage() {
  const [mode, setMode] = useState("login"); // or register
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const auth = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === "login") {
        await auth.login(email, password);
        toast({ title: "Berhasil masuk", description: "Selamat belajar!" });
      } else {
        await auth.register(email, password, name);
        toast({ title: "Pendaftaran berhasil", description: "Akun dibuat dan kamu sudah masuk." });
      }
      navigate("/learn");
    } catch (e) {
      const msg = e?.response?.data?.detail || "Gagal, coba lagi.";
      toast({ title: "Error", description: String(msg) });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-6 py-10">
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-bold">{mode === "login" ? "Masuk" : "Daftar"}</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-3" onSubmit={handleSubmit}>
            {mode === "register" && (
              <div>
                <label className="mb-1 block text-sm">Nama</label>
                <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nama panggilan" />
              </div>
            )}
            <div>
              <label className="mb-1 block text-sm">Email</label>
              <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="kamu@contoh.com" />
            </div>
            <div>
              <label className="mb-1 block text-sm">Password</label>
              <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="•••••••" />
            </div>
            <Button className="w-full bg-teal-600 hover:bg-teal-700" disabled={loading}>
              {loading ? "Memproses..." : (mode === "login" ? "Masuk" : "Daftar")}
            </Button>
          </form>
          <div className="mt-4 text-center text-sm">
            {mode === "login" ? (
              <button className="text-teal-700 hover:underline" onClick={() => setMode("register")}>Belum punya akun? Daftar</button>
            ) : (
              <button className="text-teal-700 hover:underline" onClick={() => setMode("login")}>Sudah punya akun? Masuk</button>
            )}
          </div>
        </CardContent>
      </Card>
      <div className="mt-3 text-xs text-gray-500">Catatan: Setelah login, progres dan hasil kuis akan disimpan ke server.</div>
    </div>
  );
}