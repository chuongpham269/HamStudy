"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useToast } from "@/components/ui/Toast";
import { PATH_LEVELS, UNIT_SECTIONS } from "@/lib/path";
import { formatQuestions, formatVocab, parseQuestions, parseVocab } from "@/lib/unit-format";
import type { UnitInput } from "@/lib/validation/unit";

const input =
  "block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200 sm:text-sm";
const area = `${input} font-mono`;

type Option = { id: string; label: string };

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-slate-700">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-slate-500">{hint}</span>}
    </label>
  );
}

function Box({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="space-y-4 rounded-xl bg-white p-5 ring-1 ring-slate-200">
      <legend className="px-1 text-sm font-semibold text-slate-800">{title}</legend>
      {children}
    </fieldset>
  );
}

const lines = (s: string) => s.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
const paragraphs = (s: string) => s.split(/\r?\n\s*\r?\n/).map((p) => p.replace(/\s*\r?\n\s*/g, " ").trim()).filter(Boolean);

export function UnitForm({ unitId, initial, tasks }: { unitId?: string; initial?: UnitInput; tasks: { writing: Option[]; speaking: Option[] } }) {
  const router = useRouter();
  const toast = useToast();
  const [v, setV] = useState({
    level: initial?.level ?? "A1",
    order: String(initial?.order ?? 1),
    title: initial?.title ?? "",
    description: initial?.description ?? "",
    published: initial?.published ?? true,
    grammar: initial?.grammar ?? "",
    vocab: formatVocab(initial?.vocab ?? []),
    lTitle: initial?.listening.title ?? "",
    lAudio: initial?.listening.audioUrl ?? "",
    lTranscript: (initial?.listening.transcript ?? []).join("\n"),
    lCredit: initial?.listening.credit ?? "",
    rTitle: initial?.reading.title ?? "",
    rParagraphs: (initial?.reading.paragraphs ?? []).join("\n\n"),
    rCredit: initial?.reading.credit ?? "",
    questions: formatQuestions(initial?.questions ?? []),
    writingPromptId: initial?.writingPromptId ?? "",
    speakingTopicId: initial?.speakingTopicId ?? "",
  });
  const [errors, setErrors] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setV((s) => ({ ...s, [k]: e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value }));

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const vocab = parseVocab(v.vocab);
    const qs = parseQuestions(v.questions, UNIT_SECTIONS);
    const errs = [...vocab.errors.map((x) => `Từ vựng – ${x}`), ...qs.errors.map((x) => `Câu hỏi – ${x}`)];
    setErrors(errs);
    if (errs.length) return;

    const body: UnitInput = {
      level: v.level as UnitInput["level"],
      order: Number(v.order),
      title: v.title,
      description: v.description,
      published: v.published,
      grammar: v.grammar,
      vocab: vocab.items,
      listening: { title: v.lTitle, audioUrl: v.lAudio, transcript: lines(v.lTranscript), credit: v.lCredit },
      reading: { title: v.rTitle, paragraphs: paragraphs(v.rParagraphs), credit: v.rCredit },
      questions: qs.questions,
      writingPromptId: v.writingPromptId || null,
      speakingTopicId: v.speakingTopicId || null,
    };
    setBusy(true);
    try {
      const res = await fetch(unitId ? `/api/admin/units/${unitId}` : "/api/admin/units", {
        method: unitId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Lưu thất bại.");
      toast.show("Đã lưu Unit.");
      if (unitId) router.refresh();
      else router.replace(`/admin/units/${data.id}`);
    } catch (err) {
      setErrors([(err as Error).message]);
    } finally {
      setBusy(false);
    }
  }

  const questionCount = parseQuestions(v.questions, UNIT_SECTIONS).questions.length;

  return (
    <form onSubmit={save} className="space-y-5">
      <Box title="Thông tin chung">
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Cấp độ">
            <select value={v.level} onChange={set("level")} className={input}>
              {PATH_LEVELS.map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
          </Field>
          <Field label="Thứ tự trong cấp">
            <input type="number" min={1} value={v.order} onChange={set("order")} className={input} />
          </Field>
          <label className="flex items-center gap-2 pt-6 text-sm text-slate-700">
            <input type="checkbox" checked={v.published} onChange={set("published")} /> Hiển thị cho học viên
          </label>
        </div>
        <Field label="Tên Unit">
          <input value={v.title} onChange={set("title")} className={input} required />
        </Field>
        <Field label="Mô tả ngắn">
          <input value={v.description} onChange={set("description")} className={input} />
        </Field>
      </Box>

      <Box title="Ngữ pháp">
        <Field label="Nội dung (Markdown)" hint="Để trống nếu Unit không có phần ngữ pháp.">
          <textarea rows={12} value={v.grammar} onChange={set("grammar")} className={area} />
        </Field>
      </Box>

      <Box title="Từ vựng">
        <Field label="Mỗi dòng một từ" hint="từ | nghĩa tiếng Việt | câu ví dụ (không bắt buộc)">
          <textarea rows={10} value={v.vocab} onChange={set("vocab")} className={area} />
        </Field>
      </Box>

      <Box title="Nghe">
        <Field label="Tiêu đề">
          <input value={v.lTitle} onChange={set("lTitle")} className={input} />
        </Field>
        <Field label="Đường dẫn file âm thanh" hint="Ví dụ /audio/listening/lle1-09.mp3. Để trống nếu Unit không có phần nghe.">
          <input value={v.lAudio} onChange={set("lAudio")} className={input} />
        </Field>
        <Field label="Lời thoại (mỗi dòng một câu)">
          <textarea rows={8} value={v.lTranscript} onChange={set("lTranscript")} className={area} />
        </Field>
        <Field label="Ghi nguồn (Markdown)">
          <input value={v.lCredit} onChange={set("lCredit")} className={input} />
        </Field>
      </Box>

      <Box title="Đọc">
        <Field label="Tiêu đề">
          <input value={v.rTitle} onChange={set("rTitle")} className={input} />
        </Field>
        <Field label="Bài đọc" hint="Các đoạn cách nhau một dòng trống. Để trống nếu Unit không có phần đọc.">
          <textarea rows={10} value={v.rParagraphs} onChange={set("rParagraphs")} className={area} />
        </Field>
        <Field label="Ghi nguồn (Markdown)">
          <input value={v.rCredit} onChange={set("rCredit")} className={input} />
        </Field>
      </Box>

      <Box title={`Ngân hàng câu hỏi (${questionCount} câu — mỗi lượt rút 12)`}>
        <Field
          label="Câu hỏi"
          hint={`Mỗi câu cách nhau một dòng trống. Dòng đầu "[phần] nội dung" với phần là ${UNIT_SECTIONS.join(", ")}; 4 dòng A) … D), đánh dấu đáp án đúng bằng * ở đầu; "> giải thích" (không bắt buộc). Nên có ít nhất 20 câu để mỗi lượt làm lại đổi đề.`}
        >
          <textarea rows={18} value={v.questions} onChange={set("questions")} className={area} />
        </Field>
      </Box>

      <Box title="Viết & Nói (luyện thêm; Unit cuối cấp dùng cho bài thi lên cấp)">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Đề Viết">
            <select value={v.writingPromptId} onChange={set("writingPromptId")} className={input}>
              <option value="">— Không —</option>
              {tasks.writing.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.label}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Chủ đề Nói">
            <select value={v.speakingTopicId} onChange={set("speakingTopicId")} className={input}>
              <option value="">— Không —</option>
              {tasks.speaking.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.label}
                </option>
              ))}
            </select>
          </Field>
        </div>
      </Box>

      {errors.length > 0 && (
        <ul role="alert" className="space-y-1 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-200">
          {errors.map((e, i) => (
            <li key={i}>{e}</li>
          ))}
        </ul>
      )}
      <button type="submit" disabled={busy} className="rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-700 disabled:opacity-50">
        {busy ? "Đang lưu..." : unitId ? "Lưu thay đổi" : "Tạo Unit"}
      </button>
    </form>
  );
}
