import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "@/hooks/use-toast";
import { getModules, getModuleById, getQuizByModule, loadProgress, saveProgress } from "@/mock";
import { BookOpen, CheckCircle2, NotebookPen } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { ProgressAPI, QuizAPI } from "@/lib/api";

function useModuleProgress(moduleId) {
  const auth = useAuth();
  const [progress, setProgress] = useState({});

  // Initial load
  useEffect(() => {
    const run = async () => {
      if (auth?.user) {
        try {
          const res = await ProgressAPI.get(moduleId);
          setProgress({ [moduleId]: { completed: res.completed || {} } });
          return;
        } catch (e) {
          // fallback to local
        }
      }
      setProgress(loadProgress());
    };
    run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moduleId, auth?.user]);

  const toggleLesson = async (lessonId) => {
    if (auth?.user) {
      try {
        const next = await ProgressAPI.toggle(moduleId, lessonId, !(progress[moduleId]?.completed?.[lessonId]));
        setProgress({ [moduleId]: { completed: next.completed || {} } });
        toast({ title: next.completed?.[lessonId] ? "Mantap!" : "Ditandai belum selesai", description: next.completed?.[lessonId] ? "Pelajaran selesai." : "Kamu bisa lanjut kapan saja." });
        return;
      } catch (e) {
        toast({ title: "Gagal menyimpan ke server", description: "Menggunakan penyimpanan lokal sementara." });
      }
    }
    // local fallback
    setProgress((prev) => {
      const m = prev[moduleId] || { completed: {} };
      const newVal = !m.completed[lessonId];
      const updated = {
        ...prev,
        [moduleId]: {
          ...m,
          completed: { ...m.completed, [lessonId]: newVal },
        },
      };
      saveProgress(updated);
      return updated;
    });
  };

  const percent = useMemo(() => {
    const mod = getModuleById(moduleId);
    if (!mod) return 0;
    const completed = Object.values(progress[moduleId]?.completed || {}).filter(Boolean).length;
    return Math.round((completed / mod.lessons.length) * 100);
  }, [progress, moduleId]);

  return { progress, toggleLesson, percent };
}

function ModuleList() {
  const modules = getModules();
  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold">Semua Modul</h2>
        <Link to="/tutor"><Button className="bg-orange-500 hover:bg-orange-600">Tanya AI Tutor</Button></Link>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {modules.map((m) => (
          <Card key={m.id} className="hover:shadow-md transition">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{m.title}</span>
                <Badge className={m.color === "teal" ? "bg-teal-600" : "bg-orange-500"}>Mudah</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">{m.description}</p>
              <div className="mt-4 flex justify-between text-xs text-gray-500">
                <span>{m.lessons.length} pelajaran</span>
                <Link to={`/learn/${m.id}`} className="text-teal-700 hover:underline">Buka →</Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function ModuleDetail() {
  const { moduleId } = useParams();
  const navigate = useNavigate();
  const mod = getModuleById(moduleId);
  const [selected, setSelected] = useState(mod?.lessons?.[0]?.id);
  const { percent, toggleLesson, progress } = useModuleProgress(moduleId);

  if (!mod) return <div className="p-6">Modul tidak ditemukan.</div>;
  const completed = progress[moduleId]?.completed || {};
  const currentLesson = mod.lessons.find((l) => l.id === selected);

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <Link to="/learn" className="text-sm text-gray-600 hover:underline">← Kembali</Link>
          <h2 className="mt-1 text-2xl font-bold">{mod.title}</h2>
          <p className="text-sm text-gray-600">{mod.description}</p>
        </div>
        <div className="w-56">
          <div className="mb-1 flex items-center justify-between text-xs text-gray-600">
            <span>Kemajuan</span>
            <span>{percent}%</span>
          </div>
          <Progress value={percent} />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Lessons list */}
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><BookOpen className="text-teal-600" /> Pelajaran</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {mod.lessons.map((l) => (
                <li key={l.id} className="flex items-center justify-between rounded-md border p-2">
                  <button
                    className={`text-left text-sm font-medium hover:text-teal-700 ${selected === l.id ? "text-teal-700" : "text-gray-800"}`}
                    onClick={() => setSelected(l.id)}
                  >
                    {l.title}
                    <div className="text-xs text-gray-500">{l.minutes} menit</div>
                  </button>
                  <button
                    className={`flex items-center gap-1 rounded px-2 py-1 text-xs transition ${completed[l.id] ? "bg-teal-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
                    onClick={() => toggleLesson(l.id)}
                  >
                    <CheckCircle2 size={14} /> {completed[l.id] ? "Selesai" : "Tandai"}
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex gap-2">
              <Button className="bg-orange-500 hover:bg-orange-600" onClick={() => navigate(`/learn/${moduleId}/quiz`)}>
                Mulai Kuis
              </Button>
              <Link to="/tutor"><Button variant="outline">Tanya Tutor</Button></Link>
            </div>
          </CardContent>
        </Card>

        {/* Lesson content */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>{currentLesson?.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose max-w-none text-sm text-gray-700">
              <p>{currentLesson?.content}</p>
              <div className="mt-4 rounded-lg border bg-gradient-to-br from-teal-50 to-orange-50 p-4 text-xs text-gray-600">
                Tips: Coba praktikkan isi pelajaran lalu bandingkan hasil foto sebelum dan sesudah.
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function Quiz() {
  const auth = useAuth();
  const { moduleId } = useParams();
  const navigate = useNavigate();
  const quiz = getQuizByModule(moduleId);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [serverScore, setServerScore] = useState(null);

  const score = useMemo(() => {
    if (serverScore != null) return serverScore; // prefer server score
    if (!submitted) return 0;
    return quiz.questions.reduce((acc, q) => acc + (answers[q.id] === q.answerIndex ? 1 : 0), 0);
  }, [submitted, answers, serverScore]);

  const handleSubmit = async () => {
    if (Object.keys(answers).length < quiz.questions.length) {
      toast({ title: "Yuk lengkapi dulu", description: "Masih ada soal yang belum dijawab." });
      return;
    }
    setSubmitted(true);
    toast({ title: "Kuis selesai!", description: "Lihat skor dan pembahasan di bawah." });

    if (auth?.user) {
      try {
        const normalized = Object.fromEntries(Object.entries(answers).map(([k,v]) => [String(k), v]));
        const res = await QuizAPI.submit(moduleId, normalized);
        setServerScore(res.score);
      } catch (e) {
        toast({ title: "Gagal menyimpan ke server", description: "Skor lokal tetap ditampilkan." });
      }
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-6 py-8">
      <button className="text-sm text-gray-600 hover:underline" onClick={() => navigate(-1)}>← Kembali</button>
      <h2 className="mt-2 text-2xl font-bold flex items-center gap-2"><NotebookPen className="text-orange-600" /> Kuis</h2>

      <div className="mt-6 space-y-6">
        {quiz.questions.map((q) => (
          <Card key={q.id}>
            <CardHeader>
              <CardTitle className="text-base">{q.id}. {q.question}</CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup value={answers[q.id]?.toString()} onValueChange={(val) => setAnswers((prev) => ({ ...prev, [q.id]: parseInt(val) }))}>
                {q.options.map((opt, idx) => (
                  <label key={idx} className="flex cursor-pointer items-center gap-3 rounded-md border p-2 hover:bg-gray-50">
                    <RadioGroupItem value={idx.toString()} />
                    <span className="text-sm">{opt}</span>
                  </label>
                ))}
              </RadioGroup>
              {submitted && (
                <div className="mt-3 text-sm">
                  {answers[q.id] === q.answerIndex ? (
                    <div className="rounded-md bg-teal-50 p-3 text-teal-800">Betul! {q.explanation}</div>
                  ) : (
                    <div className="rounded-md bg-orange-50 p-3 text-orange-800">Kurang tepat. {q.explanation}</div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between">
        {submitted ? (
          <div className="text-sm">
            Skor kamu: <span className="font-bold">{score}/{quiz.questions.length}</span> {serverScore != null && <span className="text-xs text-gray-500">(skor server)</span>}
          </div>
        ) : <div />}
        <div className="flex gap-2">
          {!submitted ? (
            <Button className="bg-teal-600 hover:bg-teal-700" onClick={handleSubmit}>Kumpulkan</Button>
          ) : (
            <>
              <Link to={`/learn/${moduleId}`}><Button variant="outline">Kembali ke Modul</Button></Link>
              <Button className="bg-orange-500 hover:bg-orange-600" onClick={() => { setSubmitted(false); setServerScore(null); setAnswers({}); }}>Ulangi</Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Learn() {
  const { moduleId } = useParams();
  if (!moduleId) return <ModuleList />;
  return <ModuleDetail />;
}

export { Quiz };