"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, X, Calendar, MessageSquare, Github, Globe, Send, ChevronLeft, ChevronRight } from "lucide-react";
import { modalBackdrop, modalContent, fadeIn } from "@/lib/animations";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DAYS = ["S", "M", "T", "W", "T", "F", "S"];
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const TIME_SLOTS = ["10:00 AM","11:00 AM","12:00 PM","01:00 PM","02:00 PM","03:00 PM","04:00 PM","05:00 PM"];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}
function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [tab, setTab] = useState<"call" | "message">("call");
  const today = new Date();
  const [calYear, setCalYear] = useState(today.getFullYear());
  const [calMonth, setCalMonth] = useState(today.getMonth());
  const [selectedDay, setSelectedDay] = useState(today.getDate());
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  // Message form
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const daysInMonth = getDaysInMonth(calYear, calMonth);
  const firstDay = getFirstDayOfMonth(calYear, calMonth);

  const prevMonth = () => {
    if (calMonth === 0) { setCalYear(y => y - 1); setCalMonth(11); }
    else setCalMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (calMonth === 11) { setCalYear(y => y + 1); setCalMonth(0); }
    else setCalMonth(m => m + 1);
  };

  const selectedDateStr = `${DAYS[(new Date(calYear, calMonth, selectedDay)).getDay()]?.toUpperCase() || ""}, ${MONTHS[calMonth].toUpperCase().slice(0,3)} ${selectedDay}`;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:mohamedhanii599@gmail.com?subject=Message from ${form.name}&body=${encodeURIComponent(form.message)}%0A%0AFrom: ${form.email}`;
    window.open(mailtoUrl, "_blank");
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <motion.div
            className="absolute inset-0 modal-backdrop"
            variants={modalBackdrop}
            initial="hidden" animate="visible" exit="exit"
            onClick={onClose}
          />

          <motion.div
            className="relative w-full max-w-3xl max-h-[92vh] sm:max-h-[88vh] flex flex-col rounded-t-3xl sm:rounded-3xl overflow-hidden z-10"
            style={{ background: "var(--modal-bg)", border: "1px solid var(--modal-border)" }}
            variants={modalContent}
            initial="hidden" animate="visible" exit="exit"
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-6 py-5 flex-shrink-0"
              style={{ borderBottom: "1px solid var(--border)" }}
            >
              <div className="flex items-center gap-3">
                <Mail size={20} style={{ color: "var(--accent)" }} />
                <h2 className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>
                  Contact Me
                </h2>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105"
                style={{ background: "var(--bg-card)", border: "1px solid var(--border)", color: "var(--text-secondary)" }}
              >
                <X size={16} />
              </button>
            </div>

            {/* Tab switcher */}
            <div className="px-6 py-4 flex-shrink-0" style={{ borderBottom: "1px solid var(--border)" }}>
              <div
                className="flex rounded-xl p-1"
                style={{ background: "var(--bg-secondary)" }}
              >
                {[
                  { id: "call", icon: <Calendar size={15} />, label: "Book a Call" },
                  { id: "message", icon: <MessageSquare size={15} />, label: "Message" },
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTab(t.id as "call" | "message")}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200"
                    style={{
                      background: tab === t.id ? "var(--bg-card)" : "transparent",
                      color: tab === t.id ? "var(--text-primary)" : "var(--text-muted)",
                      border: tab === t.id ? "1px solid var(--border)" : "1px solid transparent",
                    }}
                  >
                    {t.icon}
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto">
              <AnimatePresence mode="wait">
                {tab === "call" ? (
                  <motion.div
                    key="call"
                    className="grid grid-cols-1 md:grid-cols-2 h-full"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {/* Calendar */}
                    <div className="p-6" style={{ borderRight: "1px solid var(--border)" }}>
                      {/* Month nav */}
                      <div className="flex items-center justify-between mb-5">
                        <h3 className="text-base font-bold" style={{ color: "var(--text-primary)" }}>
                          {MONTHS[calMonth]} {calYear}
                        </h3>
                        <div className="flex gap-1">
                          <button
                            onClick={prevMonth}
                            className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:scale-105"
                            style={{ background: "var(--bg-card)", border: "1px solid var(--border)", color: "var(--text-secondary)" }}
                          >
                            <ChevronLeft size={15} />
                          </button>
                          <button
                            onClick={nextMonth}
                            className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:scale-105"
                            style={{ background: "var(--bg-card)", border: "1px solid var(--border)", color: "var(--text-secondary)" }}
                          >
                            <ChevronRight size={15} />
                          </button>
                        </div>
                      </div>

                      {/* Day headers */}
                      <div className="grid grid-cols-7 mb-2">
                        {DAYS.map((d, i) => (
                          <div key={i} className="text-center text-xs font-semibold py-1" style={{ color: "var(--text-muted)" }}>
                            {d}
                          </div>
                        ))}
                      </div>

                      {/* Calendar grid */}
                      <div className="grid grid-cols-7 gap-0.5">
                        {Array.from({ length: firstDay }).map((_, i) => (
                          <div key={`empty-${i}`} />
                        ))}
                        {Array.from({ length: daysInMonth }).map((_, i) => {
                          const day = i + 1;
                          const isToday =
                            day === today.getDate() &&
                            calMonth === today.getMonth() &&
                            calYear === today.getFullYear();
                          const isSelected = day === selectedDay && calMonth === today.getMonth();
                          const isPast =
                            new Date(calYear, calMonth, day) < new Date(today.getFullYear(), today.getMonth(), today.getDate());

                          return (
                            <button
                              key={day}
                              onClick={() => !isPast && setSelectedDay(day)}
                              disabled={isPast}
                              className="aspect-square flex items-center justify-center text-sm font-medium rounded-lg transition-all duration-150"
                              style={{
                                color: isPast
                                  ? "var(--text-muted)"
                                  : isSelected
                                  ? "#fff"
                                  : "var(--text-secondary)",
                                background: isSelected
                                  ? "var(--accent)"
                                  : isToday && !isSelected
                                  ? "var(--bg-card)"
                                  : "transparent",
                                border: isToday && !isSelected ? "1px solid var(--accent)" : "1px solid transparent",
                                opacity: isPast ? 0.4 : 1,
                                cursor: isPast ? "not-allowed" : "pointer",
                              }}
                            >
                              {day}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Time slots */}
                    <div className="p-6">
                      <h3 className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: "var(--text-muted)" }}>
                        {MONTHS[calMonth].toUpperCase().slice(0,3)} {selectedDay}
                      </h3>

                      <div className="mb-5">
                        <div className="flex items-center gap-2 mb-3 text-sm" style={{ color: "var(--text-muted)" }}>
                          <Globe size={14} />
                          User Timezone
                        </div>
                        <div
                          className="flex items-center justify-between px-4 py-3 rounded-xl text-sm"
                          style={{ background: "var(--bg-card)", border: "1px solid var(--border)", color: "var(--text-secondary)" }}
                        >
                          <span>UTC+02:00 (EET)</span>
                          <ChevronRight size={14} style={{ color: "var(--text-muted)" }} />
                        </div>
                      </div>

                      <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--accent)" }}>
                        Available Slots
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {TIME_SLOTS.map((slot) => (
                          <button
                            key={slot}
                            onClick={() => setSelectedSlot(slot === selectedSlot ? null : slot)}
                            className="py-2.5 px-3 rounded-xl text-sm font-medium transition-all duration-150 hover:scale-[1.02]"
                            style={{
                              background: selectedSlot === slot ? "var(--accent)" : "var(--bg-card)",
                              color: selectedSlot === slot ? "#fff" : "var(--text-secondary)",
                              border: selectedSlot === slot ? "1px solid transparent" : "1px solid var(--border)",
                            }}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>

                      {selectedSlot && (
                        <motion.a
                          href={`mailto:mohamedhanii599@gmail.com?subject=Meeting Request - ${MONTHS[calMonth]} ${selectedDay}, ${selectedSlot}&body=Hi Mohamed, I'd like to schedule a call on ${MONTHS[calMonth]} ${selectedDay} at ${selectedSlot}.`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all"
                          style={{ background: "var(--accent)", color: "#fff" }}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          whileHover={{ scale: 1.02 }}
                        >
                          <Calendar size={15} />
                          Book {MONTHS[calMonth].slice(0,3)} {selectedDay} at {selectedSlot}
                        </motion.a>
                      )}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="message"
                    className="p-6 sm:p-8"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {sent ? (
                      <motion.div
                        className="flex flex-col items-center justify-center py-16 text-center"
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                      >
                        <div className="text-5xl mb-4">✓</div>
                        <h3 className="text-xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>
                          Message sent!
                        </h3>
                        <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                          Your email client should have opened. Looking forward to connecting.
                        </p>
                      </motion.div>
                    ) : (
                      <form onSubmit={handleSend} className="space-y-4">
                        <div>
                          <label className="text-xs font-semibold uppercase tracking-widest block mb-2" style={{ color: "var(--text-muted)" }}>
                            Name
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Your name"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                            style={{
                              background: "var(--input-bg)",
                              border: "1px solid var(--border)",
                              color: "var(--text-primary)",
                            }}
                          />
                        </div>
                        <div>
                          <label className="text-xs font-semibold uppercase tracking-widest block mb-2" style={{ color: "var(--text-muted)" }}>
                            Email
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="your@email.com"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                            style={{
                              background: "var(--input-bg)",
                              border: "1px solid var(--border)",
                              color: "var(--text-primary)",
                            }}
                          />
                        </div>
                        <div>
                          <label className="text-xs font-semibold uppercase tracking-widest block mb-2" style={{ color: "var(--text-muted)" }}>
                            Message
                          </label>
                          <textarea
                            required
                            placeholder="Tell me about your project..."
                            rows={5}
                            value={form.message}
                            onChange={(e) => setForm({ ...form, message: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all resize-none"
                            style={{
                              background: "var(--input-bg)",
                              border: "1px solid var(--border)",
                              color: "var(--text-primary)",
                            }}
                          />
                        </div>
                        <motion.button
                          type="submit"
                          className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-semibold transition-all"
                          style={{ background: "var(--accent)", color: "#fff" }}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <Send size={15} />
                          Send Message
                        </motion.button>
                      </form>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
