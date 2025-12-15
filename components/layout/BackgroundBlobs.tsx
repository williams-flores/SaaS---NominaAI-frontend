'use client';

const BackgroundBlobs = () => (
  <div className="fixed inset-0 -z-10 opacity-50 pointer-events-none">
    <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-indigo-300/30 blur-[120px] animate-pulse"></div>
    <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-purple-300/30 blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
  </div>
);

export default BackgroundBlobs;
