import React, { useRef, useState, useCallback } from 'react';
import Webcam from 'react-webcam';
import { Camera, Zap } from 'lucide-react';

interface Props {
  onCapture: (image: string, intent: string) => void;
}

const CameraScreen: React.FC<Props> = ({ onCapture }) => {
  const webcamRef = useRef<Webcam>(null);
  const [intent, setIntent] = useState('');

  const capture = useCallback(() => {
    const imageSrc = webcamRef.current?.getScreenshot();
    if (imageSrc) {
      onCapture(imageSrc, intent);
    }
  }, [webcamRef, onCapture, intent]);

  const videoConstraints = {
    facingMode: "environment" // Use rear camera
  };

  return (
    <div className="h-full flex flex-col bg-black relative">
      {/* Header Overlay */}
      <div className="absolute top-0 left-0 right-0 z-10 p-6 pt-12 bg-gradient-to-b from-black/70 to-transparent">
        <div className="flex items-center gap-2 text-white mb-1">
          <Zap className="w-5 h-5 text-brand-500 fill-brand-500" />
          <span className="font-bold tracking-wider text-sm uppercase">Chef Gemini</span>
        </div>
        <h1 className="text-2xl font-semibold text-white">Scan your fridge</h1>
      </div>

      {/* Camera Viewport */}
      <div className="flex-1 relative overflow-hidden">
        <Webcam
          audio={false}
          ref={webcamRef}
          screenshotFormat="image/jpeg"
          videoConstraints={videoConstraints}
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        {/* Guide Frame */}
        <div className="absolute inset-0 border-2 border-white/20 m-8 rounded-3xl pointer-events-none flex items-center justify-center">
          <div className="text-white/50 text-sm font-medium bg-black/20 px-3 py-1 rounded-full backdrop-blur-sm">
            Align shelves here
          </div>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="bg-white rounded-t-3xl p-6 pb-10 -mt-6 z-20 shadow-xl">
        {/* Intent Input */}
        <div className="mb-6">
          <input
            type="text"
            value={intent}
            onChange={(e) => setIntent(e.target.value)}
            placeholder="What do you want to cook? (Optional)"
            className="w-full bg-gray-100 border-none rounded-xl px-4 py-3 text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand-500 focus:outline-none text-sm"
          />
        </div>

        {/* Capture Button */}
        <div className="flex justify-center">
          <button
            onClick={capture}
            className="group relative flex items-center justify-center"
          >
            <div className="w-20 h-20 rounded-full border-4 border-brand-100 flex items-center justify-center">
              <div className="w-16 h-16 bg-brand-500 rounded-full shadow-lg group-active:scale-95 transition-transform flex items-center justify-center">
                <Camera className="w-8 h-8 text-white" />
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CameraScreen;