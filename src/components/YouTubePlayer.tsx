interface YouTubePlayerProps {
  containerId: string;
}

/**
 * Renders the YouTube IFrame Player container.
 *
 * The actual <iframe> is injected by the YT IFrame API into the div
 * with the matching `containerId`. This component keeps it small but
 * visible — we do NOT hide or obscure the YouTube player to stay
 * compliant with YouTube's embedding requirements.
 */
export default function YouTubePlayer({ containerId }: YouTubePlayerProps) {
  return (
    <div className="flex flex-col items-center gap-2 py-3 px-4 border-t border-ut-border bg-ut-bg/80">
      <p className="text-[10px] font-mono text-ut-text-muted/50 uppercase tracking-widest">
        Powered by YouTube
      </p>
      <div
        id={containerId}
        className="rounded-md overflow-hidden shadow-md shadow-black/30 w-[320px] h-[180px]"
      />
    </div>
  );
}
