interface WaveDividerProps {
  topColor?: string;
  bottomColor?: string;
  flip?: boolean;
}

export function WaveDivider({
  topColor = 'transparent',
  bottomColor = '#DDF7E5',
  flip = false,
}: WaveDividerProps) {
  return (
    <div
      aria-hidden="true"
      className="w-full overflow-hidden leading-none pointer-events-none select-none"
      style={{ backgroundColor: topColor }}
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className={`block w-full h-10 sm:h-14 ${flip ? 'scale-x-[-1]' : ''}`}
      >
        <path
          d="M0,42 C240,8 480,72 720,40 C960,8 1200,66 1440,34 L1440,72 L0,72 Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}
