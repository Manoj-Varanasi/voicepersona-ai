import React from 'react';

const voices = [
  "Male",
  "Female",
  "Neutral",
  "Cute",
  "Pleasant",
  "Dramatic",
  "Professional"
];

function VoiceSelector({ voice, setVoice }) {
  return (
    <div className="selector-group">
      <label>Voice Override</label>
      <select 
        value={voice} 
        onChange={(e) => setVoice(e.target.value)}
        className="form-select"
      >
        <option value="">Auto (Based on Mode)</option>
        {voices.map(v => (
          <option key={v} value={v}>{v}</option>
        ))}
      </select>
    </div>
  );
}

export default VoiceSelector;
