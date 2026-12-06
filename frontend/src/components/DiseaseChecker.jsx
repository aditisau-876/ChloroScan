
import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  AlertCircle,
  CheckCircle2,
  ImagePlus,
  Loader2,
  ShieldCheck,
  Upload,
  X,
  Leaf,
  RefreshCw,
} from "lucide-react";
import { predictDisease } from "../api/auth";

export default function DiseaseChecker({
  plantName = "",
  scientificName = "",
}) {
  const inputRef = useRef(null);

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [organ, setOrgan] = useState("auto");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    if (!image) {
      setPreview("");
      return;
    }

    const imageUrl = URL.createObjectURL(image);
    setPreview(imageUrl);

    return () => URL.revokeObjectURL(imageUrl);
  }, [image]);

  // Close popup using Escape key
  useEffect(() => {
    if (!result || loading) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") setResult(null);
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [result, loading]);

  const processFile = (selectedFile) => {
    setError("");

    if (!selectedFile) return;

    if (!["image/jpeg", "image/png"].includes(selectedFile.type)) {
      setError("Please upload a JPG or PNG image.");
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setError("Image size must be less than 10 MB.");
      return;
    }

    setImage(selectedFile);
    setResult(null);
  };

  const handleImageChange = (event) => {
    processFile(event.target.files?.[0]);
    event.target.value = "";
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setDragging(false);
    processFile(event.dataTransfer.files?.[0]);
  };

  const handleDetection = async () => {
    if (!image) {
      setError("Please upload a plant image first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await predictDisease(image, organ);
      setResult(response.data);
    } catch (err) {
      console.error("Disease detection error:", err);

      setError(
        err.response?.data?.detail ||
        err.response?.data?.message ||
        "Unable to analyse the image. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const resetChecker = () => {
    setImage(null);
    setResult(null);
    setError("");
    setOrgan("auto");
    if (inputRef.current) inputRef.current.value = "";
  };

  const predictions = result?.predictions || [];
  const topConfidence = Number(predictions[0]?.confidence || 0);

  const assessment =
    result?.assessment ||
    (predictions.length === 0
      ? "no_match"
      : topConfidence < 20
      ? "inconclusive"
      : topConfidence < 60
      ? "possible_match"
      : "strong_match");

  const assessmentInfo = {
    inconclusive: {
      title: "Inconclusive result",
      description:
        "The image produced weak matches. These possible conditions should not be treated as confirmed diseases.",
      icon: <AlertCircle className="w-5 h-5" />,
      style: "bg-amber-50 border-amber-200 text-amber-800",
      badge: "bg-amber-100 text-amber-800",
    },
    possible_match: {
      title: "Possible disease match",
      description:
        "The image has some similarities to the listed conditions. Further inspection is recommended.",
      icon: <Activity className="w-5 h-5" />,
      style: "bg-blue-50 border-blue-200 text-blue-800",
      badge: "bg-blue-100 text-blue-800",
    },
    strong_match: {
      title: "Strong possible match",
      description:
        "The image closely matches a possible condition. This is still an AI result, not a confirmed diagnosis.",
      icon: <CheckCircle2 className="w-5 h-5" />,
      style: "bg-emerald-50 border-emerald-200 text-emerald-800",
      badge: "bg-emerald-100 text-emerald-800",
    },
    no_match: {
      title: "No clear match found",
      description:
        "The system could not find a suitable disease match for this image.",
      icon: <ShieldCheck className="w-5 h-5" />,
      style: "bg-slate-50 border-slate-200 text-slate-700",
      badge: "bg-slate-100 text-slate-700",
    },
  };

  const status =
    assessmentInfo[assessment] || assessmentInfo.inconclusive;

  const closeResult = () => setResult(null);

  return (
    <>
      <div className="w-full">

        {/* MAIN UPLOAD CARD */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 md:p-6 shadow-sm">

          <div className="flex items-center gap-3 mb-5">
            <div className="bg-emerald-50 p-3 rounded-full text-emerald-700">
              <Activity className="w-5 h-5" />
            </div>

            <div>
              <h3 className="font-semibold text-gray-800">
                Plant Health Scanner
              </h3>
              <p className="text-xs text-gray-400 mt-0.5">
                Upload a plant photo to check for possible diseases.
              </p>
            </div>
          </div>

          {plantName && (
            <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-3 mb-5">
              <p className="text-[10px] uppercase tracking-wider font-bold text-emerald-700">
                Selected plant
              </p>
              <p className="font-bold text-[#1b4d3e] mt-1">
                {plantName}
              </p>
              {scientificName && (
                <p className="text-xs italic text-gray-500 mt-0.5">
                  {scientificName}
                </p>
              )}
            </div>
          )}

          {/* IMAGE UPLOAD AREA */}
          <div
            onDragOver={(event) => {
              event.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            onClick={() => inputRef.current?.click()}
            className={`relative border-2 border-dashed rounded-2xl min-h-[220px] p-5 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 ${
              dragging
                ? "border-emerald-600 bg-emerald-50"
                : "border-gray-200 bg-[#F8F9FA] hover:border-emerald-500 hover:bg-emerald-50/30"
            }`}
          >
            <input
              ref={inputRef}
              type="file"
              accept="image/jpeg,image/png"
              onChange={handleImageChange}
              className="hidden"
            />

            {preview ? (
              <div className="w-full flex flex-col items-center gap-3">
                <img
                  src={preview}
                  alt="Selected plant"
                  className="max-h-48 max-w-full object-contain rounded-xl shadow-sm"
                />

                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" />
                  Image selected — click to change
                </div>
              </div>
            ) : (
              <>
                <div className="w-14 h-14 rounded-full bg-white shadow-sm text-emerald-700 flex items-center justify-center mb-4 border border-gray-100">
                  <ImagePlus className="w-6 h-6" />
                </div>

                <h3 className="font-bold text-gray-800">
                  Drag & Drop Plant Image
                </h3>

                <p className="text-xs text-gray-400 mt-1">
                  Or click here to browse your device
                </p>

                <div className="mt-4 inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3 py-2 rounded-lg text-xs font-bold">
                  <Upload className="w-3.5 h-3.5" />
                  Choose Image
                </div>

                <p className="text-[10px] text-gray-400 mt-3">
                  JPG or PNG · Maximum 10 MB
                </p>
              </>
            )}
          </div>

          {/* PHOTO TIPS */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-4">
            <div className="bg-[#F8F9FA] border border-gray-100 rounded-lg p-2.5 text-center text-[10px] font-semibold text-gray-500">
              💡 Good lighting
            </div>
            <div className="bg-[#F8F9FA] border border-gray-100 rounded-lg p-2.5 text-center text-[10px] font-semibold text-gray-500">
              🍃 Clear plant part
            </div>
            <div className="bg-[#F8F9FA] border border-gray-100 rounded-lg p-2.5 text-center text-[10px] font-semibold text-gray-500">
              📷 Avoid blur
            </div>
          </div>

          {/* PLANT PART */}
          <div className="mt-5">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Select plant part
            </label>

            <select
              value={organ}
              onChange={(event) => setOrgan(event.target.value)}
              className="w-full bg-[#F8F9FA] border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 outline-none focus:border-emerald-500 transition"
            >
              <option value="auto">Automatic detection</option>
              <option value="leaf">Leaf</option>
              <option value="flower">Flower</option>
              <option value="fruit">Fruit</option>
              <option value="bark">Bark</option>
            </select>
          </div>

          {error && (
            <div className="mt-4 bg-red-50 border border-red-100 text-red-700 rounded-xl p-3 flex items-start gap-2 text-sm">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              {error}
            </div>
          )}

          {/* ACTION BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-3 mt-5">
            <button
              onClick={handleDetection}
              disabled={!image || loading}
              className="flex-1 bg-[#198754] hover:bg-emerald-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold rounded-xl py-3 flex items-center justify-center gap-2 transition"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Analysing image...
                </>
              ) : (
                <>
                  <Activity className="w-5 h-5" />
                  Check Plant Health
                </>
              )}
            </button>

            {image && (
              <button
                onClick={resetChecker}
                disabled={loading}
                className="px-5 py-3 border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ANALYSIS LOADING POPUP */}
      <AnimatePresence>
        {loading && (
          <motion.div
            className="fixed inset-0 z-[100] bg-slate-900/40 backdrop-blur-md flex items-center justify-center px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.98 }}
              className="bg-white rounded-[28px] p-9 w-full max-w-md text-center shadow-2xl"
            >
              <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-4 border-slate-100 border-t-emerald-600 animate-spin" />
                <Leaf className="w-8 h-8 text-emerald-600 animate-pulse" />
              </div>

              <h2 className="text-xl font-bold text-slate-800 mt-7">
                Analysing Plant Health...
              </h2>
              <p className="text-sm text-gray-400 mt-2">
                Sending your image to Pl@ntNet for possible disease matches.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* RESULTS POPUP */}
      <AnimatePresence>
        {result && (
          <motion.div
            className="fixed inset-0 z-[100] bg-slate-900/50 backdrop-blur-md flex items-center justify-center px-3 sm:px-5 py-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeResult();
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="bg-white w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-[28px] p-5 sm:p-7 relative shadow-2xl border border-slate-100"
            >
              <button
                onClick={closeResult}
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-slate-50 flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition"
                aria-label="Close results"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="pr-10 mb-6">
                <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Pl@ntNet Analysis
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3">
                  Plant Health Results
                </h2>

                <p className="text-sm text-slate-400 mt-1">
                  Possible disease matches based on your uploaded image.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {/* IMAGE */}
                <div className="md:col-span-5">
                  <img
                    src={preview}
                    alt="Scanned plant"
                    className="w-full h-56 md:h-72 object-cover rounded-2xl border border-slate-100 shadow-sm"
                  />

                  {plantName && (
                    <div className="mt-3 bg-emerald-50/70 rounded-xl p-3">
                      <p className="text-[10px] uppercase font-bold tracking-wider text-emerald-700">
                        Selected plant
                      </p>
                      <p className="font-bold text-[#1b4d3e] mt-1">
                        {plantName}
                      </p>
                      {scientificName && (
                        <p className="text-xs italic text-gray-500">
                          {scientificName}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* RESULTS */}
                <div className="md:col-span-7">
                  <div className={`border rounded-xl p-4 ${status.style}`}>
                    <div className="flex items-start gap-3">
                      {status.icon}
                      <div>
                        <h3 className="font-bold text-sm">
                          {status.title}
                        </h3>
                        <p className="text-xs leading-relaxed mt-1">
                          {status.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {predictions.length > 0 ? (
                    <div className="mt-5">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-bold text-gray-800">
                          Possible conditions
                        </h3>
                        <span className="text-[10px] text-gray-400">
                          {predictions.length} result(s)
                        </span>
                      </div>

                      <div className="space-y-3 max-h-[310px] overflow-y-auto pr-1">
                        {predictions.map((item, index) => {
                          const score = Math.max(
                            0,
                            Math.min(100, Number(item.confidence || 0))
                          );

                          return (
                            <div
                              key={`${item.eppo_code || item.description}-${index}`}
                              className="border border-slate-100 rounded-xl p-3.5 hover:border-emerald-200 transition"
                            >
                              <div className="flex items-start justify-between gap-3">
                                <div className="min-w-0">
                                  <div className="flex items-center gap-2 mb-1">
                                    <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-1 rounded-md">
                                      #{index + 1}
                                    </span>
                                    {item.eppo_code && (
                                      <span className="text-[10px] text-gray-400">
                                        {item.eppo_code}
                                      </span>
                                    )}
                                  </div>

                                  <p className="text-sm font-semibold text-gray-800 leading-snug">
                                    {item.description || "Possible condition"}
                                  </p>
                                </div>

                                <div className="text-right shrink-0">
                                  <p className="text-lg font-black text-emerald-700">
                                    {score.toFixed(2)}%
                                  </p>
                                  <p className="text-[9px] text-gray-400">
                                    Match score
                                  </p>
                                </div>
                              </div>

                              <div className="mt-3 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-emerald-600 rounded-full"
                                  style={{ width: `${score}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <div className="mt-5 text-center bg-slate-50 rounded-xl p-6">
                      <ShieldCheck className="w-9 h-9 mx-auto text-emerald-600 mb-2" />
                      <p className="text-sm font-semibold text-gray-700">
                        No possible disease matches were returned.
                      </p>
                    </div>
                  )}

                  <div className="mt-4 bg-slate-50 border border-slate-100 rounded-xl p-3.5">
                    <p className="text-[10px] text-slate-500 leading-relaxed">
                      <strong className="text-slate-700">Important:</strong>{" "}
                      These are AI-generated possible matches, not confirmed
                      diagnoses. Match scores do not guarantee that a plant
                      has a particular disease. Consult a qualified
                      plant-health expert before taking treatment decisions.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 mt-5">
                    <button
                      onClick={() => {
                        closeResult();
                        resetChecker();
                      }}
                      className="flex-1 bg-[#198754] hover:bg-emerald-700 text-white font-bold text-sm rounded-xl py-3 transition"
                    >
                      <span className="inline-flex items-center justify-center gap-2">
                        <RefreshCw className="w-4 h-4" />
                        Scan Another Image
                      </span>
                    </button>

                    <button
                      onClick={closeResult}
                      className="px-5 py-3 border border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50 transition"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
