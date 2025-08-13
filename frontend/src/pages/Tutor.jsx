import React, { useEffect, useRef, useState } from "react";
import { askTutorMock, loadChat, saveChat } from "@/mock";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { toast } from "@/hooks/use-toast";
import { Sparkles } from "lucide-react";

export default function Tutor() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() =&gt; {
    setMessages(loadChat());
  }, []);

  useEffect(() =&gt; {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async () =&gt; {
    const text = input.trim();
    if (!text) return;
    const userMsg = { role: "user", content: text, ts: Date.now() };
    const next = [...messages, userMsg];
    setMessages(next);
    saveChat(next);
    setInput("");
    setLoading(true);
    try {
      const reply = await askTutorMock(text, next);
      const finalMsgs = [...next, reply];
      setMessages(finalMsgs);
      saveChat(finalMsgs);
    } catch (e) {
      toast({ title: "Ups, terjadi error", description: "Coba lagi ya." });
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) =&gt; {
    if (e.key === "Enter" &amp;&amp; !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-6 py-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Sparkles className="text-orange-600" /> AI Tutor</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-4 h-[420px] overflow-y-auto rounded-md border p-3">
            {messages.length === 0 &amp;&amp; (
              <div className="text-sm text-gray-600">
                Sapa Tutor: contoh, "Halo! Jelaskan aperture itu apa?"
              </div>
            )}
            {messages.map((m, idx) =&gt; (
              <div key={idx} className={`mb-3 flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] rounded-lg px-3 py-2 text-sm shadow ${m.role === "user" ? "bg-teal-600 text-white" : "bg-gray-100 text-gray-800"}`}>
                  {m.content}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {loading &amp;&amp; (
            <div className="mb-4">
              <Progress value={70} />
              <div className="mt-1 text-xs text-gray-500">Tutor sedang menulis...</div>
            </div>
          )}

          <div className="flex gap-2">
            <Input
              placeholder="Tulis pertanyaanmu..."
              value={input}
              onChange={(e) =&gt; setInput(e.target.value)}
              onKeyDown={handleKey}
            />
            <Button className="bg-orange-500 hover:bg-orange-600" onClick={send}>Kirim</Button>
          </div>
          <div className="mt-2 text-xs text-gray-500">
            Catatan: Saat ini AI Tutor masih mock (belum terhubung backend). Nanti akan dihubungkan ke Emergent LLM Key.
          </div>
        </CardContent>
      </Card>
    </div>
  );
}