import { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import InputBox from "../components/InputBox";
import Suggestions from "../components/Suggestions";
import ResultBox from "../components/ResultBox";
import UploadButton from "../components/UploadButton";
import bgImage from "../assets/gradii-1920x1080 (1).png";
import BACKEND_URL from "../utils/constants";
import Footer from "../components/Footer";

const EcoSnap = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!selectedFile) {
      setError("Please select an image first.");
      return;
    }

    setError(null);
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("image", selectedFile);

      const response = await axios.post(`${BACKEND_URL}/api/v1/image/analyze`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setResult(response.data.analyzedData);
    } catch (err) {
      console.error("Error analyzing image:", err);
      setError("Something went wrong while analyzing the image.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="bg-cover bg-center h-screen relative"
      style={{ backgroundImage: `url('${bgImage}')` }}
    >

      {loading && (
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white px-6 py-4 rounded-2xl shadow-lg font-bricolage text-green-900 text-lg animate-pulse">
            🔍 Analyzing your image...
          </div>
        </div>
      )}

      <Navbar />

      <div className="flex items-center justify-center mt-10">
        <h1 className="text-black font-bricolage font-semibold text-4xl text-center">
          What do you want to <span className="text-green-900">Recycle</span> today?
        </h1>
      </div>

      <div className="flex items-center justify-center mt-8">
        <div className="relative">
          <InputBox onFileChange={setSelectedFile} selectedFile={selectedFile} />
          <div className="absolute bottom-2 right-2">
            <UploadButton onClick={handleAnalyze} loading={loading} />
          </div>
        </div>
      </div>


      {error && (
        <div className="flex justify-center mt-4">
          <p className="text-red-700 font-bricolage">{error}</p>
        </div>
      )}


      {!result && !loading && (
        <div className="flex justify-center items-center mt-8">
          <Suggestions />
        </div>
      )}

      {result && !loading && (
        <div className="flex justify-center items-center mt-12">
          <ResultBox data={result} />
        </div>
      )}
      <div className="absolute bottom-6 w-full">
      <Footer />
      </div>
    </div>
  );
};

export default EcoSnap;

