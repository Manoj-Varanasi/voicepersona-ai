import { useState } from 'react';
import './App.css';
import ModeSelector from './components/ModeSelector';
import VoiceSelector from './components/VoiceSelector';
import AudioPlayer from './components/AudioPlayer';

const QUICK_PROMPTS = [
  "Explain quantum computing",
  "Tell a sci-fi story",
  "Give startup advice",
  "Explain recursion simply"
];

function App() {
  const [prompt, setPrompt] = useState("");
  const [mode, setMode] = useState("");
  const [customFormat, setCustomFormat] = useState("");
  const [voice, setVoice] = useState("");
  const [loading, setLoading] = useState(false);
  
  // Results
  const [resultText, setResultText] = useState("");
  const [resultAudio, setResultAudio] = useState(null);
  const [suggestedMode, setSuggestedMode] = useState("");
  const [usedVoice, setUsedVoice] = useState("");

  const [compareResults, setCompareResults] = useState([]);
  const [isComparing, setIsComparing] = useState(false);

  const generateResponse = async (overrideMode = mode) => {
    setLoading(true);
    setCompareResults([]);
    try {
      const response = await fetch("http://localhost:3001/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: overrideMode,
          customFormat,
          userInput: prompt,
          selectedVoice: voice
        })
      });
      const data = await response.json();
      setResultText(data.text);
      setResultAudio(data.audio);
      setSuggestedMode(data.suggestedMode);
      setUsedVoice(data.usedVoice);
    } catch (err) {
      console.error(err);
      setResultText("An error occurred connecting to the server.");
    }
    setLoading(false);
  };

  const handleCompare = async () => {
    if (!prompt) return;
    setIsComparing(true);
    setResultText("");
    setResultAudio(null);
    setCompareResults([]);
    
    // Choose 3 distinct modes to demonstrate changes
    const modesToCompare = ["Interview Mode", "Explain Like a Friend", "Teacher Mode"];
    const results = [];
    
    for (let m of modesToCompare) {
      try {
        const response = await fetch("http://localhost:3001/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode: m,
            customFormat: "",
            userInput: prompt,
            selectedVoice: "" // lets the backend auto-select
          })
        });
        const data = await response.json();
        results.push({ mode: m, ...data });
        setCompareResults([...results]); // update progressive view
      } catch (err) {
        console.error(err);
      }
    }
    setIsComparing(false);
  };

  const executeQuickPrompt = async (str) => {
    setPrompt(str);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>VoicePersona <span>AI</span></h1>
        <p>Change how the AI speaks with customized personas and realistic voices.</p>
      </header>

      <main className="main-content">
        <section className="input-section glass-panel">
          <div className="controls-row">
             <ModeSelector 
               mode={mode} setMode={setMode} 
               customFormat={customFormat} setCustomFormat={setCustomFormat} 
             />
             <VoiceSelector voice={voice} setVoice={setVoice} />
          </div>

          <div className="prompt-container">
            <textarea 
              className="prompt-input"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Enter your prompt here..."
              rows={4}
            />
            
            <div className="quick-prompts">
              {QUICK_PROMPTS.map((qp, idx) => (
                <button key={idx} className="chip" onClick={() => executeQuickPrompt(qp)}>
                  {qp}
                </button>
              ))}
            </div>
          </div>

          <div className="action-buttons">
            <button className="btn primary" onClick={() => generateResponse()} disabled={!prompt || loading || isComparing}>
              {loading ? "Generating Output..." : "Generate AI Output"}
            </button>
            <button className="btn outline" onClick={handleCompare} disabled={!prompt || loading || isComparing}>
              {isComparing ? "Comparing..." : "Compare Modes"}
            </button>
          </div>
        </section>

        {/* Standard Result */}
        {(resultText || loading) && !isComparing && compareResults.length === 0 && (
          <section className="result-section glass-panel">
             {loading && <div className="loader">Synthesizing Voice & Response...</div>}
             {!loading && (
               <>
                 <div className="result-header">
                   {suggestedMode && mode === "" && !customFormat && (
                     <span className="badge auto-suggest">💡 Suggested: {suggestedMode}</span>
                   )}
                   <span className="badge static">Voice Mode: {usedVoice}</span>
                 </div>
                 
                 <AudioPlayer audioSrc={resultAudio} />
                 
                 <div className="result-text">
                   {resultText}
                 </div>
               </>
             )}
          </section>
        )}

        {/* Compare Results view */}
        {compareResults.length > 0 && (
          <section className="compare-section">
            <h2>Mode Comparison</h2>
            <div className="compare-grid">
              {compareResults.map((res, idx) => (
                <div key={idx} className="compare-card glass-panel">
                  <h4>{res.mode}</h4>
                  <span className="badge mb-2">Voice: {res.usedVoice}</span>
                  <div className="text-response-small">{res.text}</div>
                  <AudioPlayer audioSrc={res.audio} />
                </div>
              ))}
              {isComparing && <div className="loader small-loader" />}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
