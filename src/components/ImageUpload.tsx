import { useRef, useState, type DragEvent, type ChangeEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, X, ImageIcon, CheckCircle, Loader2, Link2 } from "lucide-react";
import { useUpload } from "@/hooks/use-upload";

interface Props {
  value?: string;
  onChange: (url: string) => void;
  folder?: string;
  label?: string;
  compact?: boolean;
}

export function ImageUpload({ value, onChange, folder = "general", label = "Image", compact = false }: Props) {
  const { upload, uploading, progress } = useUpload();
  const [dragOver, setDragOver] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [showUrl, setShowUrl] = useState(false);
  const [urlInput, setUrlInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFile(file: File) {
    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);
    const url = await upload(file, folder);
    if (url) {
      onChange(url);
      setPreview(null);
    } else {
      setPreview(null);
    }
  }

  function onDrop(e: DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }

  function onInput(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }

  const displayImage = preview ?? value;

  if (compact) {
    return (
      <div className="flex items-center gap-2">
        {displayImage ? (
          <div className="relative h-10 w-10 rounded-lg overflow-hidden ring-1 ring-white/10 shrink-0">
            <img src={displayImage} alt="" className="h-full w-full object-cover" />
            {uploading && (
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                <Loader2 className="h-4 w-4 text-white animate-spin" />
              </div>
            )}
          </div>
        ) : (
          <div className="h-10 w-10 rounded-lg bg-white/5 ring-1 ring-white/10 flex items-center justify-center shrink-0">
            <ImageIcon className="h-4 w-4 text-muted-foreground" />
          </div>
        )}
        <div className="flex gap-1.5 flex-1">
          <button type="button" onClick={() => inputRef.current?.click()} disabled={uploading}
            className="text-xs glass rounded-lg px-2.5 py-1.5 text-muted-foreground hover:text-foreground transition-colors disabled:opacity-50">
            {uploading ? "Uploading…" : "Upload"}
          </button>
          {value && (
            <button type="button" onClick={() => onChange("")}
              className="text-xs glass rounded-lg px-2.5 py-1.5 text-red-400 hover:text-red-300 transition-colors">
              Remove
            </button>
          )}
        </div>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={onInput} />
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">{label}</span>
        <button type="button" onClick={() => setShowUrl((v) => !v)}
          className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
          <Link2 className="h-3 w-3" /> {showUrl ? "Upload file" : "Use URL instead"}
        </button>
      </div>

      {showUrl ? (
        <div className="flex gap-2">
          <input value={urlInput} onChange={(e) => setUrlInput(e.target.value)} placeholder="https://..."
            className="flex-1 rounded-xl bg-white/5 px-3 py-2 text-sm text-foreground ring-1 ring-white/10 outline-none focus:ring-[oklch(0.62_0.22_300/0.6)]" />
          <button type="button" onClick={() => { if (urlInput) { onChange(urlInput); setUrlInput(""); setShowUrl(false); } }}
            className="rounded-xl bg-astral px-4 py-2 text-sm text-primary-foreground">
            Set
          </button>
        </div>
      ) : (
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={onDrop}
          onClick={() => !uploading && inputRef.current?.click()}
          className={`relative rounded-2xl border-2 border-dashed transition-all cursor-pointer overflow-hidden
            ${dragOver ? "border-[oklch(0.62_0.22_300/0.6)] bg-[oklch(0.62_0.22_300/0.08)]" : "border-white/10 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.04]"}`}
          style={{ minHeight: displayImage ? "120px" : "100px" }}
        >
          <AnimatePresence mode="wait">
            {uploading ? (
              <motion.div key="uploading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4">
                <Loader2 className="h-6 w-6 text-muted-foreground animate-spin" />
                <div className="w-full max-w-[200px]">
                  <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <motion.div className="h-full rounded-full bg-astral"
                      animate={{ width: `${progress}%` }} transition={{ duration: 0.3 }} />
                  </div>
                  <p className="text-center text-[11px] text-muted-foreground mt-1.5">Uploading {progress}%…</p>
                </div>
              </motion.div>
            ) : displayImage ? (
              <motion.div key="preview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="relative">
                <img src={displayImage} alt="Preview" className="w-full h-32 object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <span className="rounded-lg bg-white/15 px-3 py-1.5 text-xs text-white backdrop-blur-sm">Change image</span>
                </div>
                <button type="button" onClick={(e) => { e.stopPropagation(); onChange(""); }}
                  className="absolute top-2 right-2 h-6 w-6 rounded-full bg-black/60 flex items-center justify-center hover:bg-red-500/80 transition-colors">
                  <X className="h-3 w-3 text-white" />
                </button>
              </motion.div>
            ) : (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center gap-2 p-6 text-center">
                <Upload className="h-6 w-6 text-muted-foreground" />
                <div>
                  <p className="text-sm text-foreground/70">Drop image here or <span className="text-[oklch(0.7_0.22_300)]">browse</span></p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">PNG, JPG, WEBP up to 10MB</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {value && !showUrl && (
        <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <CheckCircle className="h-3 w-3 text-green-400 shrink-0" />
          <a href={value} target="_blank" rel="noreferrer" className="truncate hover:text-foreground transition-colors max-w-xs">{value}</a>
        </div>
      )}

      <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={onInput} />
    </div>
  );
}
