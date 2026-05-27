import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const BUCKET = "astramc-media";
const MAX_MB = 10;

export function useUpload() {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  async function upload(file: File, folder = "general"): Promise<string | null> {
    if (file.size > MAX_MB * 1024 * 1024) {
      toast.error(`File too large. Max ${MAX_MB}MB.`);
      return null;
    }
    if (!file.type.startsWith("image/")) {
      toast.error("Only image files are allowed.");
      return null;
    }

    setUploading(true);
    setProgress(10);

    const ext = file.name.split(".").pop() ?? "jpg";
    const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

    try {
      setProgress(40);
      const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
        cacheControl: "3600",
        upsert: false,
        contentType: file.type,
      });

      if (error) {
        if (error.message.includes("Bucket not found")) {
          toast.error("Storage not configured. Run the Storage SQL in Supabase first.");
        } else {
          toast.error(error.message);
        }
        return null;
      }

      setProgress(90);
      const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
      setProgress(100);
      setTimeout(() => setProgress(0), 800);
      return data.publicUrl;
    } catch (e: any) {
      toast.error("Upload failed: " + (e?.message ?? "Unknown error"));
      return null;
    } finally {
      setUploading(false);
    }
  }

  async function remove(url: string): Promise<boolean> {
    try {
      const path = url.split(`/${BUCKET}/`)[1];
      if (!path) return false;
      const { error } = await supabase.storage.from(BUCKET).remove([path]);
      return !error;
    } catch {
      return false;
    }
  }

  async function list(folder = ""): Promise<any[]> {
    try {
      const { data } = await supabase.storage.from(BUCKET).list(folder, { sortBy: { column: "created_at", order: "desc" } });
      return (data ?? []).filter((f) => f.name !== ".emptyFolderPlaceholder");
    } catch {
      return [];
    }
  }

  return { upload, remove, list, uploading, progress };
}
