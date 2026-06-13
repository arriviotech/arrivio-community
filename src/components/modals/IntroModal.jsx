import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, User, Briefcase, MapPin, Home, Image as ImageIcon } from 'lucide-react';

const fieldBase =
  "w-full px-4 py-3.5 rounded-2xl outline-none transition-all text-sm font-medium";

const labelClass = "text-xs font-bold uppercase tracking-[0.18em]";

const defaultInitial = {
  name: "",
  role: "",
  buildingNumber: "",
  area: "",
  bio: "",
  avatar: "",
};

const IntroModal = ({ isOpen, onClose, initialValues, onSubmit, submitLabel }) => {
  const initial = useMemo(() => ({ ...defaultInitial, ...(initialValues || {}) }), [initialValues]);
  const [form, setForm] = useState(initial);
  const [avatarPreview, setAvatarPreview] = useState(initial.avatar || "");

  useEffect(() => {
    if (isOpen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sync initial prop into local form state on open
      setForm(initial);
      setAvatarPreview(initial.avatar || "");
    }
  }, [isOpen, initial]);

  const canSubmit =
    form.name.trim() &&
    form.role.trim() &&
    form.buildingNumber.trim() &&
    form.area.trim() &&
    form.bio.trim();

  const submit = (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    onSubmit({
      name: form.name.trim(),
      role: form.role.trim(),
      buildingNumber: form.buildingNumber.trim(),
      area: form.area.trim(),
      bio: form.bio.trim(),
      avatar: avatarPreview || "",
    });
  };

  const onPickAvatar = (file) => {
    if (!file) return;
    if (!file.type || !file.type.startsWith("image/")) return;

    // Keep it simple: store as a data URL in localStorage.
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      setAvatarPreview(result);
      setForm((f) => ({ ...f, avatar: result }));
    };
    reader.readAsDataURL(file);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[110] backdrop-blur-md"
            style={{ background: "rgba(0,0,0,0.55)" }}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 18 }}
            transition={{ type: "spring", damping: 26, stiffness: 320 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[111] w-[min(560px,calc(100vw-32px))] max-h-[90vh] overflow-y-auto p-7 md:p-8 rounded-[32px] shadow-2xl border"
            style={{ background: "var(--bg-surface)", borderColor: "var(--border)" }}
            role="dialog"
            aria-modal="true"
            aria-label="Upload your intro"
          >
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-2 rounded-full transition-colors hover:bg-black/5 dark:hover:bg-white/10"
              style={{ color: "var(--text-muted)" }}
            >
              <X size={20} />
            </button>

            <div className="mb-6">
              <h2 className="text-2xl md:text-3xl font-black tracking-tight mb-1" style={{ color: "var(--text-primary)" }}>
                Upload your intro
              </h2>
              <p className="text-sm font-medium" style={{ color: "var(--text-muted)" }}>
                Quick networking card. Share only what you want.
              </p>
            </div>

            <form onSubmit={submit} className="space-y-4">
              <div>
                <div className="flex items-center gap-2 mb-2" style={{ color: "var(--text-muted)" }}>
                  <ImageIcon size={14} />
                  <span className={labelClass}>Display image</span>
                  <span className="text-[11px] font-bold" style={{ color: "var(--text-subtle)" }}>
                    optional
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-2xl overflow-hidden flex items-center justify-center"
                    style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
                    {avatarPreview ? (
                      <img src={avatarPreview} alt="avatar preview" className="w-full h-full object-cover" />
                    ) : (
                      <User size={18} style={{ color: "var(--text-subtle)" }} />
                    )}
                  </div>
                  <label
                    className="px-4 py-3 rounded-2xl text-sm font-bold border transition-colors hover:opacity-90 cursor-pointer"
                    style={{ background: "transparent", borderColor: "var(--border)", color: "var(--text-muted)" }}
                  >
                    Upload image
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => onPickAvatar(e.target.files && e.target.files[0])}
                    />
                  </label>
                  {avatarPreview && (
                    <button
                      type="button"
                      onClick={() => { setAvatarPreview(""); setForm((f) => ({ ...f, avatar: "" })); }}
                      className="px-3 py-3 rounded-2xl text-sm font-bold border transition-colors hover:opacity-90"
                      style={{ background: "transparent", borderColor: "var(--border)", color: "var(--text-muted)" }}
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                  <div className="flex items-center gap-2 mb-2" style={{ color: "var(--text-muted)" }}>
                    <User size={14} />
                    <span className={labelClass}>Name</span>
                  </div>
                  <input
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Your name"
                    className={fieldBase}
                    style={{ background: "var(--bg-card)", border: "1px solid var(--border)", color: "var(--text-primary)" }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "var(--text-primary)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
                    required
                  />
                </div>

                <div className="relative">
                  <div className="flex items-center gap-2 mb-2" style={{ color: "var(--text-muted)" }}>
                    <Briefcase size={14} />
                    <span className={labelClass}>What are you</span>
                  </div>
                  <input
                    value={form.role}
                    onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
                    placeholder="Software Engineer, Artist, Founder..."
                    className={fieldBase}
                    style={{ background: "var(--bg-card)", border: "1px solid var(--border)", color: "var(--text-primary)" }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "var(--text-primary)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                  <div className="flex items-center gap-2 mb-2" style={{ color: "var(--text-muted)" }}>
                    <Home size={14} />
                    <span className={labelClass}>Building</span>
                  </div>
                  <input
                    value={form.buildingNumber}
                    onChange={(e) => setForm((f) => ({ ...f, buildingNumber: e.target.value }))}
                    placeholder="Building / Unit"
                    className={fieldBase}
                    style={{ background: "var(--bg-card)", border: "1px solid var(--border)", color: "var(--text-primary)" }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "var(--text-primary)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
                    required
                  />
                </div>

                <div className="relative">
                  <div className="flex items-center gap-2 mb-2" style={{ color: "var(--text-muted)" }}>
                    <MapPin size={14} />
                    <span className={labelClass}>Area</span>
                  </div>
                  <input
                    value={form.area}
                    onChange={(e) => setForm((f) => ({ ...f, area: e.target.value }))}
                    placeholder="Area / Neighborhood"
                    className={fieldBase}
                    style={{ background: "var(--bg-card)", border: "1px solid var(--border)", color: "var(--text-primary)" }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "var(--text-primary)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
                    required
                  />
                </div>
              </div>

              <div className="relative">
                <div className="flex items-center gap-2 mb-2" style={{ color: "var(--text-muted)" }}>
                  <span className={labelClass}>One liner</span>
                  <span className="text-[11px] font-bold" style={{ color: "var(--text-subtle)" }}>
                    {form.bio.trim().length}/90
                  </span>
                </div>
                <input
                  value={form.bio}
                  onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value.slice(0, 90) }))}
                  placeholder="What should people know about you?"
                  className={fieldBase}
                  style={{ background: "var(--bg-card)", border: "1px solid var(--border)", color: "var(--text-primary)" }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "var(--text-primary)")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
                  required
                />
              </div>

              <div className="pt-3 flex items-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-3 rounded-2xl text-sm font-bold border transition-colors hover:opacity-90"
                  style={{ background: "transparent", borderColor: "var(--border)", color: "var(--text-muted)" }}
                >
                  Cancel
                </button>
                <motion.button
                  whileHover={canSubmit ? { scale: 1.02 } : {}}
                  whileTap={canSubmit ? { scale: 0.98 } : {}}
                  disabled={!canSubmit}
                  type="submit"
                  className="ml-auto px-5 py-3 rounded-2xl text-sm font-black tracking-wide transition-all"
                  style={
                    canSubmit
                      ? { background: "var(--accent)", color: "var(--accent-text)" }
                      : { background: "var(--border)", color: "var(--text-subtle)", cursor: "not-allowed" }
                  }
                >
                  {submitLabel || "Save intro"}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default IntroModal;
