import React, { useState, useRef } from 'react';
import { Camera, Upload, Loader2, AlertTriangle, Ruler, CheckCircle } from 'lucide-react';

const Detect = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const fileInputRef = useRef(null);

  // Handle File Selection
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedImage(file);
      setPreviewUrl(URL.createObjectURL(file));
      setResult(null); // Reset previous results
    }
  };

  // Trigger File Input Click
  const triggerUpload = () => {
    fileInputRef.current.click();
  };

  // --- FUTURE FASTAPI INTEGRATION HERE ---
  const handleAnalysis = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);

    // TODO: Create FormData to send to FastAPI
    // const formData = new FormData();
    // formData.append('file', selectedImage);
    
    // TODO: await fetch('http://localhost:8000/api/analyze', { method: 'POST', body: formData })

    // SIMULATED DELAY & RESPONSE (Remove this when backend is ready)
    setTimeout(() => {
      setIsAnalyzing(false);
      setResult({
        isToxic: Math.random() < 0.5, // Randomly simulate toxic content
        detectedText: "Buy Now! 50% Off", // Mock OCR text
        dimensions: "12ft x 6ft", // Mock Dimensions
        toxicityReason: "None",
        complianceStatus: "Pending Review"
      });
    }, 2000);
  };

  return (
    <div className="flex flex-col items-center space-y-6 pb-20">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-gray-800">Smart Detection</h2>
        <p className="text-gray-500 text-sm px-4">
          Capture billboard images to scan for prohibited content and measure dimensions.
        </p>
      </div>

      {/* Hidden File Input */}
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        className="hidden" 
        accept="image/*"
      />

      {/* Image Preview Area */}
      <div className="w-full h-64 bg-gray-100 rounded-2xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center overflow-hidden relative">
        {previewUrl ? (
          <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
        ) : (
          <div className="text-gray-400 flex flex-col items-center">
            <Camera className="w-16 h-16 mb-2 opacity-50" />
            <span className="text-sm">No Image Selected</span>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex w-full gap-4">
        {!previewUrl ? (
          <>
            <button className="flex-1 bg-blue-900 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform">
              <Camera className="w-5 h-5" />
              Capture
            </button>
            <button 
              onClick={triggerUpload}
              className="flex-1 bg-white text-blue-900 border border-blue-900 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-sm active:scale-95 transition-transform">
              <Upload className="w-5 h-5" />
              Upload
            </button>
          </>
        ) : (
          <button 
            onClick={handleAnalysis}
            disabled={isAnalyzing}
            className="w-full bg-green-700 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform disabled:opacity-70 disabled:cursor-not-allowed">
            {isAnalyzing ? <Loader2 className="w-5 h-5 animate-spin" /> : <Upload className="w-5 h-5" />}
            {isAnalyzing ? "Scanning Content & Dimensions..." : "Analyze Compliance"}
          </button>
        )}
      </div>

      {/* Analysis Results Display */}
      {result && (
        <div className="w-full bg-white p-4 rounded-xl shadow-lg border border-gray-200 animate-in fade-in slide-in-from-bottom-4">
          <h3 className="font-bold text-lg mb-4 border-b pb-2">Analysis Results</h3>
          
          <div className="space-y-4">
            {/* Dimensions */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-gray-700">
                <Ruler className="w-5 h-5 text-blue-500" />
                <span>Dimensions</span>
              </div>
              <span className="font-mono font-bold">{result.dimensions}</span>
            </div>

            {/* Toxic/Illegal Check */}
            <div className={`p-3 rounded-lg border ${result.isToxic ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200'}`}>
              <div className="flex items-center gap-2 mb-1">
                {result.isToxic ? (
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                ) : (
                  <CheckCircle className="w-5 h-5 text-green-600" />
                )}
                <span className={`font-bold ${result.isToxic ? 'text-red-700' : 'text-green-700'}`}>
                  {result.isToxic ? "Violation Detected" : "Content Compliant"}
                </span>
              </div>
              <p className="text-xs text-gray-600 ml-7">
                {result.isToxic 
                  ? "Contains content flagged as inappropriate under local regulations." 
                  : "No toxic or illegal keywords found suitable for public display."}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Detect;