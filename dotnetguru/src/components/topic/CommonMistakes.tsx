import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";

interface CommonMistakesProps {
  mistakes: string[];
}

export function CommonMistakes({ mistakes }: CommonMistakesProps) {
  return (
    <div className="space-y-3">
      {mistakes.map((mistake, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: index * 0.08 }}
          className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-r from-red-500/5 to-transparent border border-red-500/10 hover:border-red-500/20 transition-colors group"
        >
          <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center shrink-0 mt-0.5">
            <AlertTriangle className="w-4 h-4 text-red-400" />
          </div>
          <p className="text-sm text-gray-300 leading-relaxed">{mistake}</p>
        </motion.div>
      ))}
    </div>
  );
}
