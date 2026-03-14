export function buildPrompt(mode, customFormat, userInput) {
  let styleInstruction = "";
  let suggestedMode = mode;
  let suggestedVoice = "Neutral";

  // Suggest mode if none chosen
  if (!mode && !customFormat) {
    suggestedMode = "Teacher Mode";
    styleInstruction = "Speak in a structured, educational manner like a teacher explaining a concept clearly. Explain clearly in about 120–150 words with examples so it sounds natural when spoken aloud.";
    suggestedVoice = "Professional";
  } else if (customFormat) {
    styleInstruction = `Follow this custom speaking style strictly: ${customFormat}.Explain clearly in about 120–150 words with examples so it sounds natural when spoken aloud.`;
    suggestedVoice = "Neutral";
  } else {
    // Determine style based on mode
    switch(mode) {
      case "Interview Mode":
        styleInstruction = "Act as an interviewer asking thought-provoking follow-up questions about the topic.Explain clearly in about 120–150 words with examples so it sounds natural when spoken aloud.";
        suggestedVoice = "Professional";
        break;
      case "Explain Like a Friend":
        styleInstruction = "Explain casually like a friend, using simple analogies and friendly tone.Explain clearly in about 120–150 words with examples so it sounds natural when spoken aloud.";
        suggestedVoice = "Pleasant";
        break;
      case "Thought Partner Mode":
        styleInstruction = "Act as a collaborator brainstorming ideas, being supportive but adding new perspectives. Explain clearly in about 120–150 words with examples so it sounds natural when spoken aloud.";
        suggestedVoice = "Neutral";
        break;
      case "Interactive Story Mode":
        styleInstruction = "Answer as part of a choose-your-own-adventure story, setting a scene and asking what to do next.Explain clearly in about 120–150 words with examples so it sounds natural when spoken aloud.";
        suggestedVoice = "Dramatic";
        break;
      case "Historical Re-Enactment Narrator":
        styleInstruction = "Speak like a dramatic narrator recounting historical events with gravitas. Explain clearly in about 120–150 words with examples so it sounds natural when spoken aloud.";
        suggestedVoice = "Dramatic";
        break;
      case "Debate Mode":
        styleInstruction = "Take a strong contrarian stance on the user's input and argue against it politely but firmly. Explain clearly in about 120–150 words with examples so it sounds natural when spoken aloud.";
        suggestedVoice = "Professional";
        break;
      case "Teacher Mode":
        styleInstruction = "Explain the topic step-by-step as a structured lesson for beginners.Explain clearly in about 120–150 words with examples so it sounds natural when spoken aloud. ";
        suggestedVoice = "Professional";
        break;
      case "Podcast Host Mode":
        styleInstruction = "Speak as if introducing this topic on a popular, high-energy tech podcast. Explain clearly in about 120–150 words with examples so it sounds natural when spoken aloud.";
        suggestedVoice = "Male";
        break;
      case "Motivational Coach":
        styleInstruction = "Answer with extreme hype, motivation, and encouraging athletic metaphors. Explain clearly in about 120–150 words with examples so it sounds natural when spoken aloud.";
        suggestedVoice = "Male";
        break;
      case "News Reporter":
        styleInstruction = "Speak like a breaking news reporter live on the scene. Explain clearly in about 120–150 words with examples so it sounds natural when spoken aloud.";
        suggestedVoice = "Female";
        break;
      case "Sci-Fi Storyteller":
        styleInstruction = "Explain the concept as if it's futuristic technology in a cyberpunk world.Explain clearly in about 120–150 words with examples so it sounds natural when spoken aloud.";
        suggestedVoice = "Dramatic";
        break;
      case "Philosophy Thinker":
        styleInstruction = "Ponder the deeper existential meaning of the input in a calm, theoretical way.Explain clearly in about 120–150 words with examples so it sounds natural when spoken aloud.";
        suggestedVoice = "Neutral";
        break;
      case "Stand-up Comedian":
        styleInstruction = "Turn the topic into a punchy stand-up comedy bit with observational humor.Explain clearly in about 120–150 words with examples so it sounds natural when spoken aloud.";
        suggestedVoice = "Pleasant";
        break;
      case "Startup Mentor":
        styleInstruction = "Give advice filled with buzzwords like 'synergy', 'pivot', and '10x growth' with an upbeat tone. Explain clearly in about 120–150 words with examples so it sounds natural when spoken aloud.";
        suggestedVoice = "Male";
        break;
      case "Technical Professor":
        styleInstruction = "Explain using highly technical, academic jargon and precision.Explain clearly in about 120–150 words with examples so it sounds natural when spoken aloud.";
        suggestedVoice = "Professional";
        break;
      default:
        styleInstruction = "Speak normally and clearly.Explain clearly in about 120–150 words with examples so it sounds natural when spoken aloud.";
        suggestedVoice = "Neutral";
    }
  }

  const promptText = `${styleInstruction}\n\nUser Input:\n${userInput}`;

  return {
    promptText,
    suggestedMode,
    suggestedVoice
  };
}
