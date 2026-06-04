'use client';

import { useState } from 'react';
import ResultCard from '@/components/ResultCard';

export default function Home() {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (e.target.files && e.target.files.length > 0) {
      const selectedFile = e.target.files[0];

      setImage(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setResult(null);
    }
  };

  const analyzeImage = async () => {
    if (!image) return;

    setLoading(true);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append('file', image);

      const response = await fetch(
        'http://127.0.0.1:8000/analyze',
        {
          method: 'POST',
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || 'Server Error'
        );
      }

      setResult(data);
    } catch (error: any) {
      console.error(error);
      alert(
        error.message ||
        'Gagal menghubungi backend'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-100 px-6 py-10">
      <div className="max-w-5xl mx-auto">

        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold text-slate-800">
            🐞 Smart Insect
          </h1>

          <h2 className="text-3xl font-semibold text-blue-600 mt-3">
            Identifier & AI Insights
          </h2>

          <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
            Upload gambar serangga dan dapatkan identifikasi spesies,
            confidence score, serta informasi biologis lengkap
            menggunakan EfficientNetB2 dan Gemini AI.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl border border-blue-100 p-8">

          <label className="block mb-4 font-semibold text-slate-700">
            Upload Insect Image
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="mb-6 block w-full text-sm text-slate-600"
          />

          {preview && (
            <div className="mb-6 flex justify-center">
              <img
                src={preview}
                alt="Preview"
                className="max-h-[400px] rounded-2xl shadow-lg object-contain"
              />
            </div>
          )}

          <button
            onClick={analyzeImage}
            disabled={!image || loading}
            className="
            w-full
            bg-gradient-to-r
            from-blue-500
            to-cyan-500
            hover:from-blue-600
            hover:to-cyan-600
            text-white
            py-4
            rounded-2xl
            font-bold
            text-lg
            transition-all
            duration-300
            shadow-lg
            disabled:opacity-50
            "
          >
            {loading
              ? '🔍 Analyzing Insect...'
              : '🔍 Analyze Insect'}
          </button>

        </div>

        {result && (
          <div className="mt-10">
            <ResultCard result={result} />
          </div>
        )}

      </div>
    </main>
  );
}