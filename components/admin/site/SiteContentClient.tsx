"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, Save, Trash2, ExternalLink } from "lucide-react";
import { updateSiteSetting } from "@/lib/actions/admin/site";
import type {
  AboutData,
  ChatData,
  FaqData,
  FooterData,
  GalleryData,
  HeroData,
  HowToBuyData,
  SiteContentKey,
  SoundsData,
} from "@/lib/site-content/defaults";

const inputClass =
  "w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand transition-colors";
const labelClass = "block text-[11px] uppercase tracking-wider text-gray-500 mb-1.5";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className={labelClass}>{label}</label>
      {children}
    </div>
  );
}

function TextInput({
  value,
  onChange,
  placeholder,
  textarea = false,
  rows = 3,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  textarea?: boolean;
  rows?: number;
}) {
  const props = {
    value,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      onChange(e.target.value),
    placeholder,
    className: inputClass,
  };
  return textarea ? <textarea {...props} rows={rows} /> : <input {...props} type="text" />;
}

function ImageField({
  value,
  onChange,
  label,
}: {
  value: string;
  onChange: (v: string) => void;
  label: string;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);
    const fd = new FormData();
    fd.append("file", file);
    try {
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        setError(data.error ?? "Upload gagal.");
      } else {
        onChange(data.url);
      }
    } catch {
      setError("Upload gagal. Coba lagi.");
    }
    setUploading(false);
    e.target.value = "";
  }

  return (
    <div>
      <label className={labelClass}>{label}</label>
      <div className="flex items-center gap-3">
        {value && (
          <div className="relative w-16 h-16 rounded-lg overflow-hidden border border-white/10 shrink-0 bg-zinc-900">
            <Image src={value} alt="" fill sizes="64px" className="object-cover" />
          </div>
        )}
        <input type="file" accept="image/*" onChange={handleFile} className="text-xs text-gray-400" />
      </div>
      {uploading && <p className="text-xs text-gray-500 mt-1">Uploading...</p>}
      {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
    </div>
  );
}

function RowShell({ children, onRemove }: { children: React.ReactNode; onRemove: () => void }) {
  return (
    <div className="flex items-start gap-2 bg-zinc-900/60 border border-white/10 rounded-xl p-3">
      <div className="flex-1 space-y-2">{children}</div>
      <button
        onClick={onRemove}
        className="p-2 rounded-lg bg-red-500/15 text-red-400 hover:bg-red-500/25 transition-colors"
        aria-label="Hapus baris"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );
}

function AddRowButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-1.5 text-sm bg-zinc-800 border border-white/10 text-gray-300 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors"
      type="button"
    >
      <Plus className="w-4 h-4" />
      {label}
    </button>
  );
}

function SectionFrame({
  title,
  description,
  anchor,
  onSave,
  pending,
  message,
  children,
}: {
  title: string;
  description: string;
  anchor?: string;
  onSave: () => void;
  pending: boolean;
  message: { ok: boolean; text: string } | null;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-zinc-900 border border-white/10 rounded-2xl p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-6">
        <div>
          <h2 className="text-xl font-bold">{title}</h2>
          <p className="text-sm text-gray-400 mt-1">{description}</p>
        </div>
        <div className="flex items-center gap-2">
          {anchor && (
            <a
              href={anchor}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-sm bg-zinc-800 text-gray-300 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Lihat
            </a>
          )}
          <button
            onClick={onSave}
            disabled={pending}
            type="button"
            className="flex items-center gap-2 text-sm bg-brand text-white font-bold px-4 py-2 rounded-lg hover:bg-brand-light transition-colors disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {pending ? "Menyimpan..." : "Simpan"}
          </button>
        </div>
      </div>

      {message && (
        <p className={`mb-4 text-sm ${message.ok ? "text-green-400" : "text-red-400"}`}>
          {message.text}
        </p>
      )}

      <div className="space-y-4">{children}</div>
    </div>
  );
}

/**
 * Form state yang beroperasi di atas satu objek section.
 * - field("nama") -> handler untuk field string
 * - textItem("list", idx) -> handler untuk isi list string
 * - rowField("listObj", idx, "prop") -> handler untuk prop sebuah baris objek
 * - raw("nama") -> handler nilai bebas (array/etc)
 */
function useSectionForm<T extends object>(key: SiteContentKey, initial: T) {
  const [value, setValue] = useState<T>(() => JSON.parse(JSON.stringify(initial)) as T);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const patch = (k: keyof T, updater: (prev: T) => T) =>
    setValue((prev) => ({ ...prev, ...updater(prev) }));

  const field = <K extends keyof T>(k: K) =>
    (v: string) =>
      patch(k, (prev) => ({ ...prev, [k]: v }) as T);

  const textItem = <K extends keyof T>(k: K, idx: number) =>
    (v: string) =>
      patch(k, (prev) => {
        const list = [...(prev[k] as unknown as string[])];
        list[idx] = v;
        return { ...prev, [k]: list } as T;
      });

  const rowField = <K extends keyof T>(k: K, idx: number, prop: string) =>
    (v: string) =>
      patch(k, (prev) => {
        const list = [...(prev[k] as unknown as object[])];
        list[idx] = { ...list[idx], [prop]: v };
        return { ...prev, [k]: list } as T;
      });

  const raw = (k: keyof T, item: unknown) => () =>
    patch(k, (prev) => ({ ...prev, [k]: item }) as T);

  const addList = <K extends keyof T>(k: K, item: unknown) =>
    () =>
      patch(k, (prev) => {
        const list = [...(prev[k] as unknown as unknown[]), item];
        return { ...prev, [k]: list } as T;
      });

  const removeList = <K extends keyof T>(k: K, idx: number) =>
    () =>
      patch(k, (prev) => {
        const list = (prev[k] as unknown as unknown[]).filter((_, i) => i !== idx);
        return { ...prev, [k]: list } as T;
      });

  const save = async () => {
    setPending(true);
    setMessage(null);
    const res = await updateSiteSetting(key, value);
    setPending(false);
    setMessage({ ok: res.ok, text: res.message });
  };

  return { value, field, textItem, rowField, raw, addList, removeList, pending, message, save };
}

function HeroForm({ initial }: { initial: HeroData }) {
  const { value, field, raw, pending, message, save } = useSectionForm<HeroData>("hero", initial);
  return (
    <SectionFrame
      title="Hero Section"
      description="Banner utama halaman depan — teks, tombol, dan marquee."
      anchor="/#home"
      onSave={save}
      pending={pending}
      message={message}
    >
      <ImageField label="Gambar Background" value={value.bgImage} onChange={field("bgImage")} />
      <Field label="Headline">
        <TextInput textarea rows={2} value={value.headline} onChange={field("headline")} />
      </Field>
      <Field label="Sub Headline">
        <TextInput textarea value={value.subheadline} onChange={field("subheadline")} />
      </Field>
      <Field label="Label Tombol CTA">
        <TextInput value={value.ctaLabel} onChange={field("ctaLabel")} />
      </Field>
      <Field label="Marquee Items (satu per baris)">
        <TextInput
          textarea
          rows={Math.max(2, value.marquee.length)}
          value={value.marquee.join("\n")}
          onChange={(v) => raw("marquee", v.split("\n").filter(Boolean))()}
        />
      </Field>
    </SectionFrame>
  );
}

function AboutForm({ initial }: { initial: AboutData }) {
  const { value, field, textItem, rowField, addList, removeList, pending, message, save } =
    useSectionForm<AboutData>("about", initial);
  return (
    <SectionFrame
      title="About / Our Vision"
      description="Visi, paragraf, dan daftar past events."
      anchor="/#about"
      onSave={save}
      pending={pending}
      message={message}
    >
      <Field label="Judul">
        <TextInput value={value.heading} onChange={field("heading")} />
      </Field>
      {value.paragraphs.map((p, i) => (
        <Field key={i} label={`Paragraf ${i + 1}`}>
          <div className="flex gap-2 items-end">
            <div className="flex-1">
              <TextInput textarea value={p} onChange={textItem("paragraphs", i)} />
            </div>
            <button
              onClick={removeList("paragraphs", i)}
              type="button"
              className="p-2 rounded-lg bg-red-500/15 text-red-400 hover:bg-red-500/25 transition-colors"
              aria-label="Hapus paragraf"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </Field>
      ))}
      <AddRowButton onClick={addList("paragraphs", "")} label="Tambah Paragraf" />

      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Judul Past Events">
          <TextInput value={value.pastEventsHeading} onChange={field("pastEventsHeading")} />
        </Field>
        <Field label="Intro Past Events">
          <TextInput value={value.pastEventsIntro} onChange={field("pastEventsIntro")} />
        </Field>
      </div>

      {value.pastEvents.map((ev, i) => (
        <RowShell key={i} onRemove={removeList("pastEvents", i)}>
          <div className="grid md:grid-cols-2 gap-3">
            <Field label={`Judul Kartu ${i + 1}`}>
              <TextInput value={ev.title} onChange={rowField("pastEvents", i, "title")} />
            </Field>
            <ImageField label="Gambar" value={ev.image} onChange={rowField("pastEvents", i, "image")} />
          </div>
        </RowShell>
      ))}
      <AddRowButton onClick={addList("pastEvents", { title: "", image: "" })} label="Tambah Kartu" />
    </SectionFrame>
  );
}

function SoundsForm({ initial }: { initial: SoundsData }) {
  const { value, field, rowField, addList, removeList, pending, message, save } =
    useSectionForm<SoundsData>("sounds", initial);
  return (
    <SectionFrame
      title="Delunchlanz's Sound"
      description="Judul, background, dan slide katalog musik."
      anchor="/#sounds"
      onSave={save}
      pending={pending}
      message={message}
    >
      <Field label="Judul Section">
        <TextInput value={value.sectionTitle} onChange={field("sectionTitle")} />
      </Field>
      <ImageField label="Background Slider" value={value.bgImage} onChange={field("bgImage")} />
      {value.slides.map((slide, i) => (
        <RowShell key={i} onRemove={removeList("slides", i)}>
          <Field label={`Slide ${i + 1} — Judul`}>
            <TextInput value={slide.title} onChange={rowField("slides", i, "title")} />
          </Field>
          <Field label={`Slide ${i + 1} — Deskripsi`}>
            <TextInput textarea value={slide.description} onChange={rowField("slides", i, "description")} />
          </Field>
        </RowShell>
      ))}
      <AddRowButton onClick={addList("slides", { title: "", description: "" })} label="Tambah Slide" />
    </SectionFrame>
  );
}

function GalleryForm({ initial }: { initial: GalleryData }) {
  const { value, field, rowField, addList, removeList, pending, message, save } =
    useSectionForm<GalleryData>("gallery", initial);
  return (
    <SectionFrame
      title="Event Gallery"
      description="Judul, link Instagram, dan foto galeri."
      anchor="/#gallery"
      onSave={save}
      pending={pending}
      message={message}
    >
      <Field label="Judul">
        <TextInput value={value.heading} onChange={field("heading")} />
      </Field>
      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Label Link Instagram">
          <TextInput value={value.instagramLabel} onChange={field("instagramLabel")} />
        </Field>
        <Field label="URL Instagram">
          <TextInput value={value.instagramUrl} onChange={field("instagramUrl")} />
        </Field>
      </div>
      {value.photos.map((photo, i) => (
        <RowShell key={i} onRemove={removeList("photos", i)}>
          <div className="max-w-sm">
            <ImageField label={`Foto ${i + 1}`} value={photo.url} onChange={rowField("photos", i, "url")} />
          </div>
        </RowShell>
      ))}
      <AddRowButton onClick={addList("photos", { url: "" })} label="Tambah Foto" />
    </SectionFrame>
  );
}

function HowToBuyForm({ initial }: { initial: HowToBuyData }) {
  const { value, field, rowField, addList, removeList, pending, message, save } =
    useSectionForm<HowToBuyData>("how_to_buy", initial);
  return (
    <SectionFrame
      title="How to Buy Tickets"
      description="Judul dan langkah-langkah pembelian tiket."
      anchor="/#guide"
      onSave={save}
      pending={pending}
      message={message}
    >
      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Judul">
          <TextInput value={value.heading} onChange={field("heading")} />
        </Field>
        <Field label="Subtitle">
          <TextInput value={value.subtitle} onChange={field("subtitle")} />
        </Field>
      </div>
      {value.steps.map((step, i) => (
        <RowShell key={i} onRemove={removeList("steps", i)}>
          <div className="grid md:grid-cols-2 gap-3">
            <Field label={`Step ${i + 1} — Judul`}>
              <TextInput value={step.title} onChange={rowField("steps", i, "title")} />
            </Field>
            <Field label={`Step ${i + 1} — Deskripsi`}>
              <TextInput value={step.description} onChange={rowField("steps", i, "description")} />
            </Field>
          </div>
        </RowShell>
      ))}
      <AddRowButton onClick={addList("steps", { title: "", description: "" })} label="Tambah Langkah" />
    </SectionFrame>
  );
}

function FaqForm({ initial }: { initial: FaqData }) {
  const { value, field, rowField, addList, removeList, pending, message, save } =
    useSectionForm<FaqData>("faqs", initial);
  return (
    <SectionFrame
      title="FAQ"
      description="Judul dan pertanyaan yang sering diajukan."
      anchor="/#faq"
      onSave={save}
      pending={pending}
      message={message}
    >
      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Judul">
          <TextInput value={value.heading} onChange={field("heading")} />
        </Field>
        <Field label="Subtitle">
          <TextInput value={value.subtitle} onChange={field("subtitle")} />
        </Field>
      </div>
      {value.faqs.map((faq, i) => (
        <RowShell key={i} onRemove={removeList("faqs", i)}>
          <Field label={`Pertanyaan ${i + 1}`}>
            <TextInput value={faq.question} onChange={rowField("faqs", i, "question")} />
          </Field>
          <Field label={`Jawaban ${i + 1}`}>
            <TextInput textarea rows={3} value={faq.answer} onChange={rowField("faqs", i, "answer")} />
          </Field>
        </RowShell>
      ))}
      <AddRowButton onClick={addList("faqs", { question: "", answer: "" })} label="Tambah FAQ" />
    </SectionFrame>
  );
}

function FooterForm({ initial }: { initial: FooterData }) {
  const { value, field, pending, message, save } = useSectionForm<FooterData>("footer", initial);
  return (
    <SectionFrame
      title="Footer"
      description="Tagline, kontak, dan link media sosial di footer."
      onSave={save}
      pending={pending}
      message={message}
    >
      <Field label="Tagline">
        <TextInput textarea value={value.tagline} onChange={field("tagline")} />
      </Field>
      <div className="grid md:grid-cols-2 gap-4">
        <Field label="URL Instagram">
          <TextInput value={value.instagramUrl} onChange={field("instagramUrl")} />
        </Field>
        <Field label="URL TikTok">
          <TextInput value={value.tiktokUrl} onChange={field("tiktokUrl")} />
        </Field>
        <Field label="Nomor WhatsApp (wa.me)">
          <TextInput value={value.whatsappNumber} onChange={field("whatsappNumber")} />
        </Field>
        <Field label="Tampilan Nomor WhatsApp">
          <TextInput value={value.whatsappDisplay} onChange={field("whatsappDisplay")} />
        </Field>
        <Field label="Email">
          <TextInput value={value.email} onChange={field("email")} />
        </Field>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Label Kolaborasi">
          <TextInput value={value.collabLabel} onChange={field("collabLabel")} />
        </Field>
        <Field label="URL Kolaborasi">
          <TextInput value={value.collabUrl} onChange={field("collabUrl")} />
        </Field>
        <Field label="Label Private / Brand">
          <TextInput value={value.privateLabel} onChange={field("privateLabel")} />
        </Field>
        <Field label="URL Private / Brand">
          <TextInput value={value.privateUrl} onChange={field("privateUrl")} />
        </Field>
      </div>
    </SectionFrame>
  );
}

function ChatForm({ initial }: { initial: ChatData }) {
  const { value, field, rowField, addList, removeList, pending, message, save } =
    useSectionForm<ChatData>("chat", initial);
  return (
    <SectionFrame
      title="Chat Widget"
      description="Nomor WhatsApp target dan opsi tombol chat melayang."
      onSave={save}
      pending={pending}
      message={message}
    >
      <Field label="Nomor WhatsApp (wa.me)">
        <TextInput value={value.whatsappNumber} onChange={field("whatsappNumber")} />
      </Field>
      {value.options.map((opt, i) => (
        <RowShell key={i} onRemove={removeList("options", i)}>
          <div className="grid md:grid-cols-3 gap-3">
            <Field label={`Opsi ${i + 1} — Emoji`}>
              <TextInput value={opt.icon} onChange={rowField("options", i, "icon")} />
            </Field>
            <Field label={`Opsi ${i + 1} — Judul`}>
              <TextInput value={opt.title} onChange={rowField("options", i, "title")} />
            </Field>
            <Field label={`Opsi ${i + 1} — Teks WA`}>
              <TextInput value={opt.text} onChange={rowField("options", i, "text")} />
            </Field>
          </div>
        </RowShell>
      ))}
      <AddRowButton onClick={addList("options", { title: "", text: "", icon: "" })} label="Tambah Opsi" />
    </SectionFrame>
  );
}

const TABS: { key: SiteContentKey; label: string }[] = [
  { key: "hero", label: "Hero" },
  { key: "about", label: "About" },
  { key: "sounds", label: "Sounds" },
  { key: "gallery", label: "Gallery" },
  { key: "how_to_buy", label: "How to Buy" },
  { key: "faqs", label: "FAQ" },
  { key: "footer", label: "Footer" },
  { key: "chat", label: "Chat Widget" },
];

export default function SiteContentClient({
  content,
}: {
  content: Record<SiteContentKey, unknown>;
}) {
  const [active, setActive] = useState<SiteContentKey>("hero");

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Konten Website</h1>
          <p className="text-gray-400 text-sm mt-1">
            Kelola teks &amp; gambar landing page. Perubahan langsung tampil setelah disimpan.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 border-b border-white/10 overflow-x-auto pb-0">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActive(tab.key)}
            className={`px-4 py-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
              active === tab.key
                ? "border-brand text-white"
                : "border-transparent text-gray-500 hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {active === "hero" && <HeroForm initial={content.hero as HeroData} />}
      {active === "about" && <AboutForm initial={content.about as AboutData} />}
      {active === "sounds" && <SoundsForm initial={content.sounds as SoundsData} />}
      {active === "gallery" && <GalleryForm initial={content.gallery as GalleryData} />}
      {active === "how_to_buy" && <HowToBuyForm initial={content.how_to_buy as HowToBuyData} />}
      {active === "faqs" && <FaqForm initial={content.faqs as FaqData} />}
      {active === "footer" && <FooterForm initial={content.footer as FooterData} />}
      {active === "chat" && <ChatForm initial={content.chat as ChatData} />}
    </section>
  );
}