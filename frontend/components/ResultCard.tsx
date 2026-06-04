import ReactMarkdown from "react-markdown";

interface Prediction {
  class_name: string;
  confidence: number;
}

interface ResultProps {
  result: {
    top_prediction: string;
    predictions: Prediction[];
    ai_insight: string;
  };
}

export default function ResultCard({ result }: ResultProps) {
  return (
    <div className="bg-white rounded-3xl shadow-2xl border border-blue-100 p-8">

      {/* TOP PREDICTION */}
      <div className="mb-8">

        <h2 className="text-sm font-bold tracking-widest text-blue-500 uppercase mb-2">
          Top Prediction
        </h2>

        <h1 className="text-5xl font-bold text-slate-800 capitalize">
          {result.top_prediction.replace(/_/g, " ")}
        </h1>

        <p className="text-slate-500 mt-2">
          Hasil identifikasi utama berdasarkan model EfficientNetB2.
        </p>

      </div>

      {/* CONFIDENCE SCORES */}
      <div className="mb-8">

        <h3 className="text-2xl font-bold text-slate-800 mb-4">
          📊 Confidence Scores
        </h3>

        <div className="space-y-4">

          {result.predictions.map((prediction, index) => (
            <div
              key={index}
              className="bg-slate-50 rounded-2xl p-4 border border-slate-200"
            >
              <div className="flex justify-between mb-2">

                <span className="capitalize text-slate-700 font-medium">
                  {prediction.class_name.replace(/_/g, " ")}
                </span>

                <span className="text-blue-600 font-bold">
                  {prediction.confidence.toFixed(2)}%
                </span>

              </div>

              <div className="w-full bg-slate-200 rounded-full h-3">

                <div
                  className="bg-gradient-to-r from-blue-500 to-cyan-500 h-3 rounded-full"
                  style={{
                    width: `${prediction.confidence}%`,
                  }}
                />

              </div>
            </div>
          ))}

        </div>

      </div>

      {/* AI INSIGHT */}
      <div>

        <h3 className="text-2xl font-bold text-slate-800 mb-4">
          🧠 AI Biological Insight
        </h3>

        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-2xl p-6">

          <div className="prose prose-slate max-w-none">

            <ReactMarkdown
              components={{
                p: ({ children }) => (
                  <p className="text-slate-700 leading-7 mb-3">
                    {children}
                  </p>
                ),

                strong: ({ children }) => (
                  <strong className="text-slate-900 font-bold">
                    {children}
                  </strong>
                ),

                li: ({ children }) => (
                  <li className="text-slate-700 mb-1">
                    {children}
                  </li>
                ),

                h1: ({ children }) => (
                  <h1 className="text-2xl font-bold text-slate-800 mb-3">
                    {children}
                  </h1>
                ),

                h2: ({ children }) => (
                  <h2 className="text-xl font-bold text-slate-800 mb-3">
                    {children}
                  </h2>
                ),

                h3: ({ children }) => (
                  <h3 className="text-lg font-bold text-slate-800 mb-2">
                    {children}
                  </h3>
                ),
              }}
            >
              {result.ai_insight}
            </ReactMarkdown>

          </div>

        </div>

      </div>

    </div>
  );
}