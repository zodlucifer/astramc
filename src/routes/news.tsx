import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Newspaper, Clock } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { PageLayout, PageHero } from "@/components/PageLayout";

export const Route = createFileRoute("/news")({
  head: () => ({ meta: [{ title: "News — AstraMC" }, { name: "description", content: "Latest AstraMC server news, updates, and announcements." }] }),
  component: NewsPage,
});

function NewsPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<any | null>(null);

  useEffect(() => {
    supabase.from("news_posts").select("*").eq("published", true).order("created_at", { ascending: false }).then(({ data }) => {
      setPosts(data ?? []);
      setLoading(false);
    });
  }, []);

  if (selected) {
    return (
      <PageLayout>
        <section className="py-16 px-6 pb-24">
          <div className="mx-auto max-w-3xl">
            <button onClick={() => setSelected(null)} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
              ← Back to News
            </button>
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
              {selected.cover_image && (
                <div className="aspect-video rounded-2xl overflow-hidden mb-8">
                  <img src={selected.cover_image} alt={selected.title} className="w-full h-full object-cover" />
                </div>
              )}
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                <Clock className="h-3.5 w-3.5" />
                {new Date(selected.created_at).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
              </div>
              <h1 className="font-display text-3xl md:text-4xl text-foreground mb-6">{selected.title}</h1>
              <div className="glass-strong border-gradient rounded-2xl p-6">
                <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">{selected.body}</p>
              </div>
            </motion.div>
          </div>
        </section>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <PageHero badge="Updates" title="Server News" subtitle="Stay up to date with the latest AstraMC announcements, patches, and events." />

      <section className="py-8 px-6 pb-24">
        <div className="mx-auto max-w-4xl">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {Array.from({ length: 4 }).map((_, i) => <div key={i} className="glass rounded-2xl p-5 animate-pulse h-48" />)}
            </div>
          ) : posts.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="glass-strong border-gradient rounded-3xl p-20 text-center">
              <Newspaper className="h-14 w-14 text-muted-foreground mx-auto mb-5 opacity-30" />
              <h2 className="font-display text-2xl text-foreground mb-3">News Coming Soon</h2>
              <p className="text-muted-foreground max-w-sm mx-auto text-sm leading-relaxed">
                AstraMC is just getting started. Server updates, event announcements, and patch notes will appear here. Stay tuned on our Discord for real-time updates.
              </p>
              <a href="https://discord.gg/Z95yKT7AXD" target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 mt-6 rounded-xl bg-astral px-5 py-2.5 text-sm font-medium text-primary-foreground hover:scale-[1.03] transition-transform shadow-[0_0_25px_-10px_oklch(0.62_0.22_300/0.8)]">
                Follow on Discord
              </a>
            </motion.div>
          ) : (
            <>
              {/* Featured Post */}
              {posts[0] && (
                <motion.button initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                  onClick={() => setSelected(posts[0])}
                  className="w-full glass-strong border-gradient rounded-3xl overflow-hidden mb-6 text-left hover:bg-white/[0.03] transition-colors group">
                  {posts[0].cover_image && (
                    <div className="aspect-[21/9] overflow-hidden">
                      <img src={posts[0].cover_image} alt={posts[0].title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="inline-flex items-center gap-1.5 rounded-full glass px-3 py-1 text-xs text-muted-foreground mb-3">
                      <Clock className="h-3 w-3" />
                      {new Date(posts[0].created_at).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                    </div>
                    <h2 className="font-display text-2xl text-foreground mb-2 group-hover:text-gradient transition-all">{posts[0].title}</h2>
                    {posts[0].excerpt && <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">{posts[0].excerpt}</p>}
                  </div>
                </motion.button>
              )}

              {/* Rest of Posts */}
              {posts.length > 1 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {posts.slice(1).map((post, i) => (
                    <motion.button key={post.id} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                      onClick={() => setSelected(post)}
                      className="glass border-gradient rounded-2xl overflow-hidden text-left hover:bg-white/[0.03] transition-colors group">
                      {post.cover_image && (
                        <div className="aspect-video overflow-hidden">
                          <img src={post.cover_image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        </div>
                      )}
                      <div className="p-5">
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-2">
                          <Clock className="h-3 w-3" />
                          {new Date(post.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                        </div>
                        <h3 className="font-display text-base text-foreground group-hover:text-gradient transition-all mb-1">{post.title}</h3>
                        {post.excerpt && <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">{post.excerpt}</p>}
                      </div>
                    </motion.button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </PageLayout>
  );
}
