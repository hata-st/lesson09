import "./style.css";

// ============================================================
// ここを自分の情報に書き換えてください
// ============================================================

const oshi = {
  name: "ロクデナシ",
  catchcopy: "繊細な歌声が紡ぎ出す、儚さと美しさが交差する世界",
  description:
    "ロクデナシは、ボーカルの「にんじん」とボカロPらによる次世代音楽プロジェクトからはじまったアーティストである。孤独や不安、希望といった人間の感情を丁寧に描き出し、聴く人の心に深く響く楽曲を生み出している。主に、SNSや動画配信サイトにて人気を集め、若い世代から幅広く支持を獲得している。",
  imageUrl: "",
  genre: " J-pop / エモーショナル・ポップ",
  since: "2021",
};

type Point = {
  label: string;
  text: string;
};

const points: Point[] = [
  {
    label: "音楽",
    text: "何と言っても一番の魅力は音楽にある。繊細さだけではない、力強さや耳に残るメロディ。思わず口ずさんでしまうほど中毒性がある。有名なボカロPさんが楽曲を提供していることもあり、クオリティは言うまでもないが、そこにロクデナシとしての世界観が加わって、唯一無二の音楽として新たな発見がある。",
  },
  {
    label: "映像",
    text: "派手さや表現の強さが素晴らしいと言われる現代においては珍しく、ロクデナシのMVは、ほとんど動きのないものが多い。美しい星空、光が描かれることが多く、その小さな変化に物語を感じられる。ただ、最新のものだと少し動きが増えている・・・それもまた良い。",
  },
  {
    label: "歌詞に描かれたメッセージ",
    text: "歌詞というのも重要なポイントだ。ロクデナシの楽曲は、単に「失恋ソング」「応援ソング」というよりも孤独や不安、自己否定などからくる小さな希望を描いている。前向きさせるのではなく、共感してくれて、寄り添ってくれるような、そんなメッセージが込められている。",
  },
];

type Item = {
  title: string;
  year: string;
  note: string;
};

const picks: Item[] = [
  {
    title: "ユリイカ",
    year: "2024/4",
    note: "傘村トータさん作詞、作曲の儚く、力強い曲。アニメ「終末トレインどこへいく？」のエンディングにもなった。一番好き。",
  },
  {
    title: "アルビレオ",
    year: "2024/9",
    note: "ナユタン星人さん作詞、作曲の比較的、希望に溢れた曲。首振りが止まらない。",
  },
  {
    title: "About You",
    year: "2024/6",
    note: "Guianoさん作詞、作曲の刻々と綺麗な曲。思わず手を叩きたくなる。",
  },
  {
    title: "言の刃",
    year: "2025/1",
    note: "一二三さん提供のちょっと異質な雰囲気のある曲。盛り上がりに欠ける分後味が尾を引く。",
  },
];

// ============================================================
// コンポーネント（基本的に変更不要）
// ============================================================

function Hero() {
  return (
    <section className="hero">
      {oshi.imageUrl && (
        <div className="hero-image-wrap">
          <img className="hero-image" src={oshi.imageUrl} alt={oshi.name} />
          <div className="hero-image-overlay" />
        </div>
      )}
      <div className="hero-content">
        <p className="hero-genre">
          {oshi.genre} · since {oshi.since}
        </p>
        <h1 className="hero-name">{oshi.name}</h1>
        <p className="hero-catchcopy">{oshi.catchcopy}</p>
      </div>
    </section>
  );
}

function Description() {
  return (
    <section className="section">
      <h2 className="section-title">About</h2>
      <p className="description-text">{oshi.description}</p>
    </section>
  );
}

function Points() {
  return (
    <section className="section">
      <h2 className="section-title">推しポイント</h2>
      <div className="points-list">
        {points.map((p) => (
          <div key={p.label} className="point-item">
            <span className="point-label">{p.label}</span>
            <p className="point-text">{p.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Picks() {
  return (
    <section className="section">
      <h2 className="section-title">My Picks</h2>
      <div className="picks-grid">
        {picks.map((item, i) => (
          <div key={i} className="pick-card">
            <span className="pick-number">0{i + 1}</span>
            <h3 className="pick-title">{item.title}</h3>
            <p className="pick-year">{item.year}</p>
            <p className="pick-note">{item.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function App() {
  return (
    <div className="page">
      <Hero />
      <main className="container">
        <Description />
        <Points />
        <Picks />
      </main>
      <footer className="footer">
        <p>My Favorite · {oshi.name}</p>
      </footer>
    </div>
  );
}

export default App;
