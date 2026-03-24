import { motion } from "framer-motion";
import { Lightbulb } from "lucide-react";

interface ProTipsProps {
  tips: string[];
}

export function ProTips({ tips }: ProTipsProps) {
  return (
    <div className="space-y-3">
      {tips.map((tip, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: index * 0.08 }}
          className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-r from-amber-500/5 to-transparent border border-amber-500/10 hover:border-amber-500/20 transition-colors"
        >
          <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center shrink-0 mt-0.5">
            <Lightbulb className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-sm text-gray-300 leading-relaxed">{tip}</p>
        </motion.div>
      ))}
    </div>
  );
}
