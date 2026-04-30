"use client";

import { useState, useTransition, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { dispatch, type DispatchResult } from "@/app/actions/dispatch";

interface Service {
  type: string;
  priority: "CRITICAL" | "HIGH" | "STANDARD";
  priorityColor: string;
  slots: string;
  slotsUrgent: boolean;
}

const SERVICES: Service[] = [
  {
    type: "AI System Audit",
    priority: "CRITICAL",
    priorityColor: "#EF4444",
    slots: "2 Remaining",
    slotsUrgent: true,
  },
  {
    type: "Prompt Architecture",
    priority: "HIGH",
    priorityColor: "#F59E0B",
    slots: "3 Remaining",
    slotsUrgent: false,
  },
  {
    type: "Interactive UI Overhaul",
    priority: "STANDARD",
    priorityColor: "#10B981",
    slots: "Open",
    slotsUrgent: false,
  },
];

function ScanButton({ onClick, label = "INITIAL DISPATCH" }: { onClick: () => void; label?: string }) {
  return (
    <button
      onClick={onClick}
      className="scan-btn font-mono text-[10px] uppercase tracking-widest px-4 py-1.5 rounded relative overflow-hidden transition-all duration-300"
      style={{
        border: "1px solid rgba(139,92,246,0.4)",
        color: "#8B5CF6",
        background: "rgba(139,92,246,0.06)",
        boxShadow: "none",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 0 15px rgba(168, 85, 247, 0.6)";
        e.currentTarget.style.background = "rgba(168, 85, 247, 0.2)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.background = "rgba(139,92,246,0.06)";
      }}
    >
      {label}
    </button>
  );
}

interface ModalProps {
  serviceType: string;
  onClose: () => void;
}

function BookingModal({ serviceType, onClose }: ModalProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<DispatchResult | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;
    const formData = new FormData(formRef.current);
    formData.set("serviceType", serviceType);
    startTransition(async () => {
      const res = await dispatch(formData);
      setResult(res);
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center px-4 backdrop-blur-xl"
      style={{ background: "rgba(10,10,10,0.6)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.97 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md relative"
        style={{
          background: "rgba(255,255,255,0.03)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(139,92,246,0.25)",
          borderRadius: "14px",
          padding: "28px",
        }}
      >
        {/* Top edge glow */}
        <div
          className="absolute top-0 left-0 right-0 h-px rounded-t-[14px]"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(139,92,246,0.6), transparent)",
          }}
        />

        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.4em] opacity-40 mb-1.5"
              style={{ color: "#8B5CF6" }}>
              Tactical Scheduler
            </p>
            <h3
              className="font-mono font-bold uppercase tracking-widest text-sm"
              style={{ color: "#e2e8f0", letterSpacing: "0.12em" }}
            >
              {serviceType}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="font-mono text-xs opacity-30 hover:opacity-70 transition-opacity"
            style={{ color: "#94a3b8" }}
            aria-label="Close modal"
          >
            [ESC]
          </button>
        </div>

        <AnimatePresence mode="wait">
          {result?.status === "DISPATCH_CONFIRMED" ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="py-4 font-[family-name:var(--font-geist-mono)]"
            >
              {/* Glassmorphism modal */}
              <div
                className="rounded-lg p-6 text-center mb-6"
                style={{
                  background: "rgba(168, 85, 247, 0.05)",
                  border: "1px solid rgba(168, 85, 247, 0.2)",
                  backdropFilter: "blur(12px)",
                }}
              >
                <div className="flex justify-center mb-4">
                  <span className="w-3 h-3 rounded-full shadow-[0_0_15px_rgba(168,85,247,0.8)]" style={{ background: "#a855f7" }} />
                </div>
                <h4 className="text-sm uppercase tracking-widest font-bold mb-2 font-mono" style={{ color: "#e2e8f0" }}>
                  UPLINK ESTABLISHED.
                </h4>
                <p className="text-xs opacity-70 leading-relaxed font-mono" style={{ color: "#a855f7" }}>
                  Email dispatched to Architect.
                </p>
              </div>

              <a
                href={`https://wa.me/${result.phone}?text=${encodeURIComponent("System Handshake Initialized. I just viewed your Command Center and want to discuss a project.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-[11px] uppercase font-bold tracking-widest py-4 rounded-lg relative flex items-center justify-center transition-all duration-300 font-mono"
                style={{
                  border: "1px solid rgba(168, 85, 247, 0.8)",
                  color: "#fff",
                  background: "rgba(168, 85, 247, 0.15)",
                  boxShadow: "0 0 20px rgba(168, 85, 247, 0.5)",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(168, 85, 247, 0.3)";
                  e.currentTarget.style.boxShadow = "0 0 30px rgba(168, 85, 247, 0.8)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(168, 85, 247, 0.15)";
                  e.currentTarget.style.boxShadow = "0 0 20px rgba(168, 85, 247, 0.5)";
                }}
              >
                START PRIORITY CHAT (WHATSAPP)
              </a>
              <button
                onClick={onClose}
                className="mt-5 w-full text-[10px] uppercase tracking-widest py-2 rounded relative overflow-hidden transition-colors font-mono"
                style={{
                  color: "#94a3b8",
                  background: "transparent",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#e2e8f0")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#94a3b8")}
              >
                Close Terminal
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              ref={formRef}
              onSubmit={handleSubmit}
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col gap-4"
            >
              {[
                { name: "name", label: "Name", type: "text", placeholder: "e.g. Alex Morgan" },
                { name: "companyUrl", label: "Company URL", type: "url", placeholder: "https://yourcompany.com" },
              ].map((field) => (
                <div key={field.name} className="flex flex-col gap-1.5">
                  <label
                    htmlFor={`field-${field.name}`}
                    className="font-mono text-[10px] uppercase tracking-[0.3em] opacity-50"
                    style={{ color: "#94a3b8" }}
                  >
                    {field.label}
                  </label>
                  <input
                    id={`field-${field.name}`}
                    name={field.name}
                    type={field.type}
                    placeholder={field.placeholder}
                    required
                    className="font-mono text-xs px-3 py-2.5 rounded outline-none transition-all duration-200"
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(139,92,246,0.18)",
                      color: "#e2e8f0",
                      caretColor: "#8B5CF6",
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = "rgba(168, 85, 247, 0.8)";
                      e.currentTarget.style.boxShadow = "0 0 10px rgba(168, 85, 247, 0.3)";
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = "rgba(139,92,246,0.18)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  />
                </div>
              ))}

              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[10px] uppercase tracking-[0.3em] opacity-50" style={{ color: "#94a3b8" }}>Specific Interest</label>
                <input
                  type="text"
                  name="serviceType"
                  value={serviceType}
                  readOnly
                  className="font-mono text-xs px-3 py-2.5 rounded outline-none transition-all duration-200 opacity-70"
                  style={{
                    background: "rgba(168, 85, 247, 0.05)",
                    border: "1px solid rgba(168, 85, 247, 0.3)",
                    color: "#a855f7",
                  }}
                />
              </div>

              {/* Honeypot hidden field */}
              <input type="text" name="bot_field" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />

              {result && result.status !== "DISPATCH_CONFIRMED" && (
                <p className="font-mono text-[11px]" style={{ color: "#EF4444" }}>
                  Error initializing uplink.
                </p>
              )}

              <button
                type="submit"
                disabled={isPending}
                className="scan-btn mt-2 w-full font-bold text-xs uppercase tracking-widest py-3 rounded relative overflow-hidden transition-all duration-300 flex items-center justify-center gap-1 font-mono"
                style={{
                  border: "1px solid rgba(168, 85, 247, 0.5)",
                  color: isPending ? "#d8b4fe" : "#a855f7",
                  background: isPending ? "rgba(168, 85, 247, 0.15)" : "rgba(168, 85, 247, 0.08)",
                  boxShadow: isPending ? "0 0 15px rgba(168, 85, 247, 0.3)" : "none",
                }}
                onMouseEnter={(e) => {
                  if (!isPending) {
                    e.currentTarget.style.boxShadow = "0 0 20px rgba(168, 85, 247, 0.6)";
                    e.currentTarget.style.background = "rgba(168, 85, 247, 0.2)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isPending) {
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.background = "rgba(168, 85, 247, 0.08)";
                  }
                }}
              >
                {isPending ? (
                  <>
                    <span className="w-1.5 h-1.5 rounded-full animate-ping absolute left-4" style={{ background: "#d8b4fe" }}></span>
                    <span className="animate-pulse" style={{ color: "#d8b4fe" }}>TRANSMITTING...</span>
                  </>
                ) : (
                  "CONFIRM SYSTEM DISPATCH"
                )}
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

export default function TacticalScheduler() {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  return (
    <>
      <section
        id="scheduler"
        className="relative z-10 px-6 pb-20 max-w-5xl mx-auto"
      >
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex items-center gap-4 mb-8"
        >
          <span
            className="font-mono text-[10px] uppercase tracking-[0.4em] opacity-50"
            style={{ color: "#8B5CF6" }}
          >
            Tactical Appointment
          </span>
          <div
            className="flex-1 h-px"
            style={{
              background:
                "linear-gradient(90deg, rgba(139,92,246,0.25), transparent)",
            }}
          />
          <span
            className="font-mono text-[10px] opacity-30 tracking-widest"
            style={{ color: "#94a3b8" }}
          >
            DEPLOYMENT SCHEDULER
          </span>
        </motion.div>

        {/* Table card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="glass-card rounded-xl overflow-hidden"
        >
          {/* Top edge accent */}
          <div
            className="h-px w-full"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(139,92,246,0.5), transparent)",
            }}
          />

          {/* Table header */}
          <div
            className="grid font-mono text-[10px] uppercase tracking-[0.25em] px-6 py-3"
            style={{
              color: "#94a3b8",
              borderBottom: "1px solid rgba(139,92,246,0.1)",
              gridTemplateColumns: "1fr auto auto auto",
              gap: "1.5rem",
            }}
          >
            <span>Service Type</span>
            <span className="text-center w-32">Priority</span>
            <span className="text-center w-40">Available Slots</span>
            <span className="text-center w-48">Action</span>
          </div>

          {/* Rows */}
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.type}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
              className="grid items-center px-6 py-4 group transition-colors duration-200"
              style={{
                gridTemplateColumns: "1fr auto auto auto",
                gap: "1.5rem",
                borderBottom:
                  i < SERVICES.length - 1
                    ? "1px solid rgba(139,92,246,0.07)"
                    : "none",
                background: "transparent",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "rgba(139,92,246,0.03)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "transparent")
              }
            >
              {/* Service Type */}
              <div className="flex items-center gap-3">
                <div
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: service.priorityColor, opacity: 0.8 }}
                />
                <span
                  className="font-mono text-sm font-medium"
                  style={{ color: "#e2e8f0" }}
                >
                  {service.type}
                </span>
              </div>

              {/* Priority */}
              <div className="w-32 flex justify-center">
                <span
                  className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded"
                  style={{
                    color: service.priorityColor,
                    background: `${service.priorityColor}14`,
                    border: `1px solid ${service.priorityColor}33`,
                  }}
                >
                  {service.priority}
                </span>
              </div>

              {/* Slots */}
              <div className="w-40 flex justify-center">
                <span
                  className="font-mono text-xs"
                  style={{
                    color: service.slotsUrgent ? "#EF4444" : "#94a3b8",
                  }}
                >
                  {service.slotsUrgent && (
                    <span className="mr-1.5" style={{ color: "#EF4444" }}>▲</span>
                  )}
                  {service.slots}
                </span>
              </div>

              {/* Action */}
              <div className="w-48 flex justify-center">
                <ScanButton onClick={() => setSelectedService(service.type)} />
              </div>
            </motion.div>
          ))}

          {/* Footer strip */}
          <div
            className="px-6 py-3 flex items-center justify-between"
            style={{ borderTop: "1px solid rgba(139,92,246,0.08)" }}
          >
            <span
              className="font-mono text-[10px] opacity-25 tracking-widest"
              style={{ color: "#94a3b8" }}
            >
              slots refresh every 72hrs
            </span>
            <span
              className="font-mono text-[10px] opacity-25 tracking-widest"
              style={{ color: "#8B5CF6" }}
            >
              ENC // TLS 1.3
            </span>
          </div>
        </motion.div>
      </section>

      {/* Booking modal */}
      <AnimatePresence>
        {selectedService && (
          <BookingModal
            serviceType={selectedService}
            onClose={() => setSelectedService(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
