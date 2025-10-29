import { useState } from "react";

interface InputBoxProps {
  onFileChange: (file: File | null) => void;
  selectedFile: File | null;
}

const InputBox = ({ onFileChange, selectedFile }: InputBoxProps) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileChange(e.target.files[0]);
    }
  };


  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };


  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      onFileChange(file);
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`flex items-center justify-center w-[800px] h-32 border-2 border-dashed rounded-lg relative transition font-bricolage cursor-pointer ${
        isDragging ? "bg-green-100 border-green-900" : "bg-white/30 border-green-900 hover:bg-white/40"
      }`}
    >
      <label
        htmlFor="file-input"
        className="text-green-900 text-center text-md px-4"
      >
        {selectedFile
          ? selectedFile.name
          : isDragging
          ? "Drop your image here 🖼️"
          : "Drag and Drop an Image or Click to Choose"}
      </label>

      <input
        id="file-input"
        type="file"
        className="hidden"
        onChange={handleFileChange}
        accept="image/*"
      />
    </div>
  );
};

export default InputBox;
