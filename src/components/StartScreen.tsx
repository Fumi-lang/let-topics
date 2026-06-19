type Props = {
  onStart: () => void;
};

export default function StartScreen({ onStart }: Props) {
  return (
    <div className="card">
      <h1 className="app-title">LET トピック集</h1>
      <button className="btn btn-start" onClick={onStart}>
        スタート
      </button>
    </div>
  );
}
