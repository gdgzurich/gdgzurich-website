export function BackgroundDots() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <div
        className="google-dot w-3 h-3 bg-[rgb(251,188,5)] top-[8%] left-[30%]"
        style={
          {
            "--dx": "260px",
            "--dy": "180px",
            "--duration": "16s",
          } as React.CSSProperties
        }
      />
      <div
        className="google-dot w-4 h-4 bg-[rgb(52,168,83)] top-[12%] right-[5%]"
        style={
          {
            "--dx": "-220px",
            "--dy": "200px",
            "--duration": "15s",
          } as React.CSSProperties
        }
      />
      <div
        className="google-dot w-2 h-2 bg-[rgb(66,133,244)] top-[25%] right-[10%]"
        style={
          {
            "--dx": "200px",
            "--dy": "-180px",
            "--duration": "20s",
            "--delay": "1s",
          } as React.CSSProperties
        }
      />
      <div
        className="google-dot w-3 h-3 bg-[rgb(234,67,53)] top-[35%] left-[85%]"
        style={
          {
            "--dx": "-260px",
            "--dy": "220px",
            "--duration": "16s",
            "--delay": "0.5s",
          } as React.CSSProperties
        }
      />
      <div
        className="google-dot w-4 h-4 bg-[rgb(251,188,5)] top-[45%] right-[85%]"
        style={
          {
            "--dx": "230px",
            "--dy": "-190px",
            "--duration": "15s",
            "--delay": "0.8s",
          } as React.CSSProperties
        }
      />
      <div
        className="google-dot w-2 h-2 bg-[rgb(52,168,83)] top-[55%] left-[3%]"
        style={
          {
            "--dx": "210px",
            "--dy": "200px",
            "--duration": "18s",
            "--delay": "0.3s",
          } as React.CSSProperties
        }
      />
      <div
        className="google-dot w-3 h-3 bg-[rgb(66,133,244)] top-[65%] right-[50%]"
        style={
          {
            "--dx": "-240px",
            "--dy": "210px",
            "--duration": "20s",
            "--delay": "1.2s",
          } as React.CSSProperties
        }
      />
      <div
        className="google-dot w-2 h-2 bg-[rgb(234,67,53)] top-[75%] left-[15%]"
        style={
          {
            "--dx": "230px",
            "--dy": "-210px",
            "--duration": "15s",
            "--delay": "0.6s",
          } as React.CSSProperties
        }
      />
      <div
        className="google-dot w-4 h-4 bg-[rgb(251,188,5)] top-[85%] right-[20%]"
        style={
          {
            "--dx": "-260px",
            "--dy": "190px",
            "--duration": "15s",
            "--delay": "1s",
          } as React.CSSProperties
        }
      />
    </div>
  );
}
