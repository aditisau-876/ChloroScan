
import React, { useEffect, useState } from "react";
import {
  Activity,
  AlertCircle,
  CheckCircle2,
  ImagePlus,
  Loader2,
  ShieldCheck,
  Upload,
  X,
} from "lucide-react";
import { predictDisease } from "../api/auth";

export default function DiseaseChecker({
  plantName = "",
  scientificName = "",
}) {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [organ, setOrgan] = useState("auto");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!image) {
      setPreview("");
      return;
    }

    const imageUrl = URL.createObjectURL(image);
    setPreview(imageUrl);

    return () => URL.revokeObjectURL(imageUrl);
  }, [image]);

  const handleImageChange = (event) => {
    const selectedFile = event.target.files?.[0];

    setResult(null);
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
  };

  const handleDetection = async () => {
    if (!image) {
      setError("Please upload a clear plant image first.");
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
        "The image produced weak matches. The possible disease results below should not be treated as confirmed.",
      icon: <AlertCircle className="w-6 h-6" />,
      style: "bg-amber-50 border-amber-200 text-amber-800",
    },
    possible_match: {
      title: "Possible disease match",
      description:
        "The image has some similarities to the listed conditions. Further inspection is recommended.",
      icon: <Activity className="w-6 h-6" />,
      style: "bg-blue-50 border-blue-200 text-blue-800",
    },
    strong_match: {
      title: "Strong possible match",
      description:
        "The image closely matches a possible condition. This is still an AI result, not a confirmed diagnosis.",
      icon: <CheckCircle2 className="w-6 h-6" />,
      style: "bg-emerald-50 border-emerald-200 text-emerald-800",
    },
    no_match: {
      title: "No clear match found",
      description:
        "The system could not find a suitable disease match for this image.",
      icon: <ShieldCheck className="w-6 h-6" />,
      style: "bg-slate-50 border-slate-200 text-slate-700",
    },
  };

  const status = assessmentInfo[assessment] || assessmentInfo.inconclusive;

  return (
    <div className="w-full space-y-6">

      {/* Upload Section */}
      <div className="bg-white border border-emerald-100 rounded-2xl p-5 md:p-7 shadow-sm">

        <div className="flex items-start gap-3 mb-5">
          <div className="bg-emerald-50 text-emerald-700 p-3 rounded-xl">
            <Activity className="w-6 h-6" />
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#1b4d3e]">
              Plant Health Scanner
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Upload a photo of your plant to check for possible diseases.
            </p>
          </div>
        </div>

        {plantName && (
          <div className="bg-emerald-50/70 border border-emerald-100 rounded-xl p-3 mb-5">
            <p className="text-xs text-emerald-700 font-semibold">
              SELECTED PLANT
            </p>

            <p className="font-bold text-[#1b4d3e] mt-1">
              {plantName}
            </p>

            {scientificName && (
              <p className="text-sm italic text-gray-500">
                {scientificName}
              </p>
            )}
          </div>
        )}

        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Select plant part
        </label>

        <select
          value={organ}
          onChange={(e) => setOrgan(e.target.value)}
          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm mb-5 outline-none focus:border-emerald-500 bg-white"
        >
          <option value="auto">Automatic detection</option>
          <option value="leaf">Leaf</option>
          <option value="flower">Flower</option>
          <option value="fruit">Fruit</option>
          <option value="bark">Bark</option>
        </select>

        <label className="block cursor-pointer">
          <input
            type="file"
            accept="image/jpeg,image/png"
            onChange={handleImageChange}
            className="hidden"
          />

          <div className="border-2 border-dashed border-emerald-200 hover:border-emerald-500 bg-emerald-50/30 hover:bg-emerald-50 rounded-2xl p-6 text-center transition-all">

            {preview ? (
              <div className="space-y-3">
                <img
                  src={preview}
                  alt="Selected plant"
                  className="max-h-64 mx-auto rounded-xl object-contain"
                />

                <p className="text-sm font-semibold text-emerald-700">
                  Image selected — click to change
                </p>
              </div>
            ) : (
              <div className="py-5">
                <div className="w-14 h-14 mx-auto bg-emerald-100 text-emerald-700 rounded-2xl flex items-center justify-center mb-3">
                  <ImagePlus className="w-7 h-7" />
                </div>

                <p className="font-bold text-gray-700">
                  Upload a plant image
                </p>

                <p className="text-sm text-gray-400 mt-1">
                  Click to browse JPG or PNG files
                </p>

                <p className="text-xs text-gray-400 mt-2">
                  Maximum image size: 10 MB
                </p>
              </div>
            )}
          </div>
        </label>

        {error && (
          <div className="mt-4 bg-red-50 border border-red-100 text-red-700 rounded-xl p-3 flex gap-2 text-sm">
            <AlertCircle className="w-5 h-5 shrink-0" />
            {error}
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 mt-5">

          <button
            onClick={handleDetection}
            disabled={!image || loading}
            className="flex-1 bg-[#198754] hover:bg-[#146c43] disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold rounded-xl py-3 flex items-center justify-center gap-2 transition"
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

          {(image || result) && (
            <button
              onClick={resetChecker}
              disabled={loading}
              className="px-5 py-3 border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 flex items-center justify-center gap-2"
            >
              <X className="w-4 h-4" />
              Reset
            </button>
          )}

        </div>
      </div>

      {/* Results Section */}
      {result && (
        <div className="bg-white border border-gray-100 rounded-2xl p-5 md:p-7 shadow-sm">

          <div className="flex items-center gap-3 mb-5">
            <div className="bg-emerald-50 text-emerald-700 p-3 rounded-xl">
              <ShieldCheck className="w-6 h-6" />
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#1b4d3e]">
                Analysis Results
              </h2>
              <p className="text-sm text-gray-500">
                Possible matches from Pl@ntNet
              </p>
            </div>
          </div>

          <div className={`border rounded-xl p-4 mb-5 ${status.style}`}>
            <div className="flex gap-3 items-start">
              {status.icon}

              <div>
                <h3 className="font-bold">
                  {status.title}
                </h3>

                <p className="text-sm mt-1 leading-relaxed">
                  {status.description}
                </p>
              </div>
            </div>
          </div>

          {predictions.length > 0 ? (
            <div className="space-y-3">
              <h3 className="font-bold text-gray-800">
                Possible conditions
              </h3>

              {predictions.map((item, index) => (
                <div
                  key={`${item.eppo_code || item.description}-${index}`}
                  className="border border-gray-100 rounded-xl p-4 hover:border-emerald-200 transition"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">

                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="bg-emerald-50 text-emerald-700 text-xs font-bold px-2 py-1 rounded-md">
                          #{index + 1}
                        </span>

                        {item.eppo_code && (
                          <span className="text-xs text-gray-400">
                            {item.eppo_code}
                          </span>
                        )}
                      </div>

                      <p className="font-semibold text-gray-800">
                        {item.description || "Possible condition"}
                      </p>
                    </div>

                    <div className="sm:text-right">
                      <p className="text-lg font-bold text-[#198754]">
                        {Number(item.confidence || 0).toFixed(2)}%
                      </p>

                      <p className="text-xs text-gray-400">
                        Match score
                      </p>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <ShieldCheck className="w-10 h-10 mx-auto mb-3 text-emerald-500" />
              <p className="font-semibold">
                No possible disease matches were returned.
              </p>
            </div>
          )}

          <div className="mt-5 bg-gray-50 rounded-xl p-4 text-xs text-gray-500 leading-relaxed">
            <strong className="text-gray-700">Important:</strong>{" "}
            These are AI-generated possible matches, not confirmed diagnoses.
            Match scores do not guarantee that a plant has a particular disease.
            Check the plant carefully and consult a qualified plant-health
            expert before taking treatment decisions.
          </div>

        </div>
      )}
    </div>
  );
}
