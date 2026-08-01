type TagVariant = "orange" | "green" | "purple";

const variantStyles: Record<TagVariant, { bg: string; text: string; border: string }> = {
  orange: {
    bg: "bg-[#FFF1EB]",
    text: "text-[#FF6B40]",
    border: "border-[#FFE6DC]",
  },
  green: {
    bg: "bg-[#22C55E]/5",
    text: "text-[#22C55E]",
    border: "border-[#22C55E]/20",
  },
  purple: {
    bg: "bg-[#8B5CF6]/5",
    text: "text-[#8B5CF6]",
    border: "border-[#8B5CF6]/20",
  },
};

interface TagProps {
  label: string;
  variant: TagVariant;
}

export function Tag({ label, variant }: TagProps) {
  const styles = variantStyles[variant];

  return (
    <div className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm font-medium ${styles.bg} ${styles.text} ${styles.border}`}>
      <span>{label}</span>
      <button
        type="button"
        className="flex h-5 w-5 items-center justify-center rounded-full text-current transition hover:bg-white/70"
        aria-label="Remove tag"
      >
        ×
      </button>
    </div>
  );
}
