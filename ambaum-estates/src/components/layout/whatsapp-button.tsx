"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface WhatsAppButtonProps {
  phoneNumber?: string;
  message?: string;
}

export function WhatsAppButton({
  phoneNumber = "34XXXXXXXXX", // Replace with actual number
  message = "Hello! I'm interested in your properties in Costa del Sol.",
}: WhatsAppButtonProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isTooltipVisible, setIsTooltipVisible] = useState(false);

  useEffect(() => {
    // Show button after scroll or after a delay
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    // Initial delay before showing
    const timer = setTimeout(() => setIsVisible(true), 3000);

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timer);
    };
  }, []);

  const handleClick = () => {
    const encodedMessage = encodeURIComponent(message);
    const url = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(url, "_blank");
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="fixed bottom-6 right-6 z-50"
        >
          {/* Tooltip */}
          <AnimatePresence>
            {isTooltipVisible && (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap"
              >
                <div className="bg-white rounded-lg shadow-soft-lg px-4 py-2 text-sm text-charcoal font-medium">
                  Chat with us on WhatsApp
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-2 h-2 bg-white rotate-45" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Button */}
          <button
            onClick={handleClick}
            onMouseEnter={() => setIsTooltipVisible(true)}
            onMouseLeave={() => setIsTooltipVisible(false)}
            className={cn(
              "group relative flex items-center justify-center",
              "w-14 h-14 rounded-full",
              "bg-[#25D366] text-white",
              "shadow-lg shadow-[#25D366]/30",
              "hover:scale-110 hover:shadow-xl hover:shadow-[#25D366]/40",
              "active:scale-105",
              "transition-all duration-300"
            )}
            aria-label="Contact us on WhatsApp"
          >
            {/* Pulse animation */}
            <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25" />

            {/* Icon */}
            <MessageCircle size={24} className="relative z-10" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Alternative: Expandable WhatsApp widget with pre-chat form
export function WhatsAppWidget({
  phoneNumber = "34XXXXXXXXX",
}: {
  phoneNumber?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleSend = () => {
    const encodedMessage = encodeURIComponent(
      message || "Hello! I'm interested in your properties."
    );
    const url = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(url, "_blank");
    setIsOpen(false);
    setMessage("");
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-6 right-6 z-50"
        >
          {/* Expanded Widget */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 10 }}
                className="absolute bottom-16 right-0 w-80 bg-white rounded-2xl shadow-soft-xl overflow-hidden"
              >
                {/* Header */}
                <div className="bg-[#25D366] px-4 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                      <MessageCircle size={20} className="text-white" />
                    </div>
                    <div>
                      <p className="text-white font-medium text-sm">
                        Ambaum Estates
                      </p>
                      <p className="text-white/70 text-xs">
                        Typically replies instantly
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Chat Area */}
                <div className="p-4 bg-sand-100">
                  <div className="bg-white rounded-lg p-3 shadow-soft">
                    <p className="text-sm text-charcoal">
                      Hello! 👋 How can we help you find your dream property in
                      the Costa del Sol?
                    </p>
                    <p className="text-xs text-slate mt-1">Just now</p>
                  </div>
                </div>

                {/* Input Area */}
                <div className="p-4 border-t border-sand-200">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Type your message..."
                      className="flex-1 px-3 py-2 text-sm border border-sand-300 rounded-lg focus:outline-none focus:border-[#25D366] transition-colors"
                      onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    />
                    <button
                      onClick={handleSend}
                      className="px-4 py-2 bg-[#25D366] text-white rounded-lg hover:bg-[#22c55e] transition-colors text-sm font-medium"
                    >
                      Send
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Toggle Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={cn(
              "flex items-center justify-center",
              "w-14 h-14 rounded-full",
              "bg-[#25D366] text-white",
              "shadow-lg shadow-[#25D366]/30",
              "hover:scale-110 hover:shadow-xl",
              "transition-all duration-300"
            )}
          >
            {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
