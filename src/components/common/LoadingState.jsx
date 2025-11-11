"use client";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

export const LoadingState = () => {
  return (
    <div className="flex justify-center items-center h-screen bg-white dark:bg-slate-900">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
      >
        <Loader2 className="w-12 h-12 text-blue-600 dark:text-blue-400" />
      </motion.div>
    </div>
  );
};
