import { motion } from "framer-motion";

interface ResultBoxProps {
  data: {
    category?: string;
    objectName?: string;
    isRecyclable?: boolean;
    tip?: string;
    imageUrl?: string;
  } | null;
}

const ResultBox = ({ data }: ResultBoxProps) => {
  if (!data) return null;

  const lines = [
    { label: "🧩 Object:", value: data.objectName },
    { label: "♻️ Recyclable:", value: data.isRecyclable ? "Yes" : "No" },
    { label: "💡 Recycling Tip:", value: data.tip },
  ];

  return (
    <motion.div
      className="relative flex flex-col items-start justify-center w-[800px] bg-white/30 rounded p-6 font-bricolage text-green-900 overflow-hidden"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
    >

      <div className="absolute inset-0 rounded border-2 border-dashed border-transparent animate-borderMove pointer-events-none"></div>

      {lines.map((line, index) => (
        <motion.p
          key={index}
          className="relative z-10"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.5, duration: 0.5 }}
        >
          <strong>{line.label}</strong>{" "}
          <motion.span>
            {line.value?.split("").map((char, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.5 + i * 0.03 }}
              >
                {char}
              </motion.span>
            ))}
          </motion.span>
        </motion.p>
      ))}

      {data.imageUrl && (
        <motion.div
          className="mt-4 relative z-10"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: lines.length * 0.5 }}
        >
          <img
            src={data.imageUrl}
            alt={data.objectName}
            className="rounded-lg max-h-48"
          />
        </motion.div>
      )}
    </motion.div>
  );
};

export default ResultBox;
