import { useEffect } from 'react';

let audioContext;
let nextPlayTime = 0;

function getAudioContext() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
    nextPlayTime = audioContext.currentTime;
  }
  return audioContext;
}

function decodeAndPlay(base64) {
  try {
    const raw = atob(base64);
    const buffer = new ArrayBuffer(raw.length);
    const view = new Uint8Array(buffer);
    for (let i = 0; i < raw.length; i++) {
      view[i] = raw.charCodeAt(i);
    }

    const sampleCount = view.length / 2;
    const audioBuffer = getAudioContext().createBuffer(1, sampleCount, 16000);
    const floatArray = audioBuffer.getChannelData(0);

    for (let i = 0; i < sampleCount; i++) {
      const low = view[i * 2];
      const high = view[i * 2 + 1];
      const int16 = (high << 8) | low;
      const signed = int16 >= 0x8000 ? int16 - 0x10000 : int16;
      floatArray[i] = Math.max(-1, Math.min(1, signed / 32768 * 1.2));
    }

    const source = getAudioContext().createBufferSource();
    source.buffer = audioBuffer;
    source.connect(getAudioContext().destination);
    source.start(nextPlayTime);
    nextPlayTime += audioBuffer.duration;

    console.log("🎙️ Played mic_audio");
  } catch (e) {
    console.error("❌ Error decoding base64:", e);
  }
}

export default function MicAudioPlayer({ base64 }) {
  useEffect(() => {
    if (base64) decodeAndPlay(base64);
  }, [base64]);

  return null;
}
