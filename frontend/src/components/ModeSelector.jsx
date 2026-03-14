import React from 'react';

const modes = [
  "Interview Mode",
  "Explain Like a Friend",
  "Thought Partner Mode",
  "Interactive Story Mode",
  "Historical Re-Enactment Narrator",
  "Debate Mode",
  "Teacher Mode",
  "Podcast Host Mode",
  "Motivational Coach",
  "News Reporter",
  "Sci-Fi Storyteller",
  "Philosophy Thinker",
  "Stand-up Comedian",
  "Startup Mentor",
  "Technical Professor"
];

function ModeSelector({ mode, setMode, customFormat, setCustomFormat }) {
  const isCustom = customFormat.length > 0;

  return (
    <div className="selector-group">
      <label>Speaking Mode</label>
      <select 
        value={isCustom ? "custom" : mode} 
        onChange={(e) => {
          if (e.target.value !== "custom") {
            setMode(e.target.value);
            setCustomFormat("");
          } else {
            setMode("");
          }
        }}
        className="form-select"
      >
        <option value="">Auto-Suggest</option>
        {modes.map(m => (
          <option key={m} value={m}>{m}</option>
        ))}
        <option value="custom">Custom Format...</option>
      </select>
      
      {(isCustom || mode === "") && (
        <input 
          type="text" 
          placeholder='e.g. "Talk like a pirate"' 
          value={customFormat}
          onChange={(e) => setCustomFormat(e.target.value)}
          className="form-input mt-2"
        />
      )}
    </div>
  );
}

export default ModeSelector;
