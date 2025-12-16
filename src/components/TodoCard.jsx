import { motion } from "framer-motion";

export default function TodoCard({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-md bg-slate-900/80 backdrop-blur-xl rounded-2xl shadow-xl p-6"
    >
      {children}
    </motion.div>
  );
}
