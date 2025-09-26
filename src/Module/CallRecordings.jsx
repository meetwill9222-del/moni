import React, { useState } from 'react';
import MicAudioPlayer from './MicAudioPlayer'; // adjust the import path

const IPhoneFrame = ({ children }) => {
  return (
    <div className="relative w-[375px] h-[720px] bg-black rounded-[60px] shadow-xl mx-auto p-6">
      {/* Notch */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 w-[150px] h-[30px] bg-gray-900 rounded-b-[30px] z-10 flex justify-center items-center space-x-2">
        <div className="w-12 h-2 bg-gray-700 rounded-full"></div>
        <div className="w-4 h-4 bg-gray-700 rounded-full"></div>
      </div>

      {/* Screen */}
      <div className="absolute top-14 left-6 right-6 bottom-6 bg-gray-900 rounded-3xl overflow-hidden shadow-inner flex flex-col">
        {children}
      </div>

      {/* Home indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-20 h-1.5 bg-gray-700 rounded-full"></div>
    </div>
  );
};

const CallRecordings = ({ recordings = [], selectedClientId }) => {
  // Filter recordings if clientId selected
  const filteredRecordings = selectedClientId
    ? recordings.filter(r => Number(r.clientId) === Number(selectedClientId))
    : recordings;

  // State for which recording is playing (by filename or index)
  const [playingFilename, setPlayingFilename] = useState(null);

  // Toggle play/pause for a recording
  const togglePlay = (filename) => {
    if (playingFilename === filename) {
      setPlayingFilename(null); // pause
    } else {
      setPlayingFilename(filename); // play this one
    }
  };

  return (
    <IPhoneFrame>
      {/* iPhone top bar */}
      <div className="h-10 bg-gray-800 text-white flex items-center justify-between px-4 font-semibold border-b border-gray-700">
        <span>Call Recordings</span>
      </div>

      {/* Scrollable list or no recordings */}
      <div className="flex-1 overflow-y-auto p-4">
        {filteredRecordings.length === 0 ? (
          <p className="text-center text-gray-500 mt-8">No call recordings found</p>
        ) : (
          filteredRecordings.map((rec, i) => {
            const isPlaying = playingFilename === rec.filename;
            return (
              <div
                key={i}
                className="flex items-center justify-between px-4 py-3 border-b border-gray-700"
              >
                <div>
                  <div className="font-medium text-white">
                    {rec.filename || `Recording #${i + 1}`}
                  </div>
                  <div className="text-xs text-gray-400">
                    {new Date(rec.recorded_at).toLocaleString()}
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  {/* Play/Pause button */}
                  <button
                    onClick={() => togglePlay(rec.filename)}
                    className="text-blue-400 hover:text-blue-500 focus:outline-none"
                    aria-label={isPlaying ? "Pause recording" : "Play recording"}
                  >
                    {isPlaying ? (
                      // Pause icon (simple ||)
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none"
                        viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10 9v6m4-6v6" />
                      </svg>
                    ) : (
                      // Play icon (triangle)
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none"
                        viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-6.586-3.793A1 1 0 007 8.344v7.312a1 1 0 001.166.986l6.586-1.517a1 1 0 00.752-.945v-3.712a1 1 0 00-.752-.7z" />
                      </svg>
                    )}
                  </button>

                  {/* Render MicAudioPlayer only if this recording is playing */}
                  {isPlaying && <MicAudioPlayer base64={rec.audio_base64} />}
                </div>
              </div>
            );
          })
        )}
      </div>
    </IPhoneFrame>
  );
};

export default CallRecordings;
