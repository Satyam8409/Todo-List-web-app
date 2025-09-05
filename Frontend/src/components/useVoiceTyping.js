import { useState, useEffect } from 'react';

const useVoiceTyping = (onResult) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [recognition, setRecognition] = useState(null);

  useEffect(() => {
    // Check for browser support
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.error("Web Speech API is not supported in this browser.");
      return;
    }

    const newRecognition = new SpeechRecognition();
    newRecognition.continuous = false; // Stop listening after a single result
    newRecognition.interimResults = false; // Don't show partial results

    newRecognition.onstart = () => {
      setIsListening(true);
    };

    newRecognition.onresult = (event) => {
      const speechToText = event.results[0][0].transcript;
      setTranscript(speechToText);
      onResult(speechToText); // Pass the result to the component
      setIsListening(false);
    };

    newRecognition.onend = () => {
      setIsListening(false);
    };

    newRecognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
    };

    setRecognition(newRecognition);

    // Clean up recognition instance on component unmount
    return () => {
      if (newRecognition) {
        newRecognition.stop();
      }
    };
  }, [onResult]);

  const startListening = () => {
    if (recognition) {
      recognition.start();
      setTranscript('');
    }
  };

  const stopListening = () => {
    if (recognition) {
      recognition.stop();
    }
  };

  return {
    isListening,
    transcript,
    startListening,
    stopListening
  };
};

export default useVoiceTyping;