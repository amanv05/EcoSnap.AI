interface UploadButtonProps {
  onClick: () => void;
  loading: boolean;
}

const UploadButton = ({ onClick, loading }: UploadButtonProps) => {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className="px-6 py-2 bg-green-900 text-white rounded font-bricolage disabled:opacity-50 hover:bg-green-800 transition-all"
    >
      {loading ? "Analyzing..." : "Analyze"}
    </button>
  );
};

export default UploadButton;
