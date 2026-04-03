"use client";
import { useState } from "react";

const ACCENT_TEXT = "text-pink-400";
const ACCENT_BG = "bg-pink-500";
const ACCENT_BG_HOVER = "hover:bg-pink-600";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div><label className="block text-sm font-medium text-gray-300 mb-1.5">{label}</label>{children}</div>;
}
function Select({ id, children, value, onChange }: { id: string; children: React.ReactNode; value: string; onChange: (v: string) => void }) {
  return <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500/50 focus:border-pink-500">{children}</select>;
}
function Input({ id, value, onChange, placeholder }: { id: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return <input id={id} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500/50 focus:border-pink-500" />;
}

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const [homeType, setHomeType] = useState("single family");
  const [residentAges, setResidentAges] = useState("");
  const [mobilityLevels, setMobilityLevels] = useState("full mobility");
  const [longTermStay, setLongTermStay] = useState("10+ years");
  const [budgetTier, setBudgetTier] = useState("mid-range");
  const [stories, setStories] = useState("single story");
  const [caregiverNeeds, setCaregiverNeeds] = useState("none");
  const [outdoorAccess, setOutdoorAccess] = useState("standard");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setOutput(""); setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ homeType, residentAges, mobilityLevels, longTermStay, budgetTier, stories, caregiverNeeds, outdoorAccess }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: any) { setError(err.message); } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-white mb-2">♿ AI Universal Design & Aging-in-Place Assessment</h1>
          <p className="text-gray-400 text-sm">Generate universal design assessments and aging-in-place modification plans</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <form onSubmit={handleSubmit} className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-5">
            <h2 className={`text-lg font-semibold ${ACCENT_TEXT} border-b border-gray-800 pb-2`}>Accessibility Assessment Inputs</h2>

            <Field label="Home Type">
              <Select id="homeType" value={homeType} onChange={setHomeType}>
                <option value="single family">Single Family</option>
                <option value="townhouse">Townhouse</option>
                <option value="condo">Condo</option>
                <option value="multi-family">Multi-Family</option>
                <option value="manufactured">Manufactured Home</option>
              </Select>
            </Field>

            <Field label="Current Resident Ages"><Input id="residentAges" value={residentAges} onChange={setResidentAges} placeholder="e.g. 72, 68, 40, 12" /></Field>

            <div className="grid grid-cols-2 gap-4">
              <Field label="Mobility Levels">
                <Select id="mobilityLevels" value={mobilityLevels} onChange={setMobilityLevels}>
                  <option value="full mobility">Full Mobility</option>
                  <option value="occasional aid">Occasional Aid (cane)</option>
                  <option value="walker/wheelchair">Walker/Wheelchair</option>
                  <option value="mixed">Mixed (varied mobility)</option>
                </Select>
              </Field>
              <Field label="Long-Term Stay Plans">
                <Select id="longTermStay" value={longTermStay} onChange={setLongTermStay}>
                  <option value="1-3 years">1-3 Years</option>
                  <option value="3-7 years">3-7 Years</option>
                  <option value="7-10 years">7-10 Years</option>
                  <option value="10+ years">10+ Years (Forever Home)</option>
                </Select>
              </Field>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Field label="Budget Tier">
                <Select id="budgetTier" value={budgetTier} onChange={setBudgetTier}>
                  <option value="essential">Essential Only</option>
                  <option value="mid-range">Mid-Range</option>
                  <option value="comprehensive">Comprehensive</option>
                  <option value="full remodel">Full Remodel</option>
                </Select>
              </Field>
              <Field label="Home Structure">
                <Select id="stories" value={stories} onChange={setStories}>
                  <option value="single story">Single Story</option>
                  <option value="multi-story">Multi-Story (with elevator/lift planned)</option>
                  <option value="multi-story basic">Multi-Story (no elevator)</option>
                  <option value="split level">Split Level</option>
                </Select>
              </Field>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Field label="Caregiver Needs">
                <Select id="caregiverNeeds" value={caregiverNeeds} onChange={setCaregiverNeeds}>
                  <option value="none">None</option>
                  <option value="part-time">Part-Time Caregiver</option>
                  <option value="full-time live-in">Full-Time Live-In</option>
                  <option value="occasional respite">Respite/Overnight</option>
                </Select>
              </Field>
              <Field label="Outdoor Access">
                <Select id="outdoorAccess" value={outdoorAccess} onChange={setOutdoorAccess}>
                  <option value="standard">Standard (steps ok)</option>
                  <option value="ramp needed">Ramp Needed</option>
                  <option value="ground level">Ground Level Entry Required</option>
                  <option value="garden/patio">Garden/Patio Access Important</option>
                </Select>
              </Field>
            </div>

            <button type="submit" disabled={loading}
              className={`w-full ${ACCENT_BG} ${ACCENT_BG_HOVER} text-white font-semibold py-2.5 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed`}>
              {loading ? "Generating Assessment..." : "Generate Universal Design Plan"}
            </button>
          </form>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <h2 className={`text-lg font-semibold ${ACCENT_TEXT} border-b border-gray-800 pb-2 mb-4`}>Generated Output</h2>
            {error && <div className="text-red-400 text-sm bg-red-950/30 border border-red-900/50 rounded-lg p-3">{error}</div>}
            {loading && <div className="flex items-center gap-3 text-gray-400 text-sm"><span className="animate-spin inline-block w-4 h-4 border-2 border-pink-500 border-t-transparent rounded-full"></span>Generating your universal design assessment...</div>}
            {!loading && !output && !error && <p className="text-gray-500 text-sm italic">Your universal design assessment will appear here.</p>}
            {output && <pre className="text-gray-300 text-sm whitespace-pre-wrap font-mono leading-relaxed bg-gray-950/50 rounded-lg p-4 max-h-[600px] overflow-y-auto">{output}</pre>}
          </div>
        </div>
      </div>
    </div>
  );
}
