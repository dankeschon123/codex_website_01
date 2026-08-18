const destinations = [
  {
    name: "京都",
    country: "日本 · Japan",
    note: "古寺、茶屋与一场樱花雨",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=85",
    size: "large",
  },
  {
    name: "圣托里尼",
    country: "希腊 · Greece",
    note: "把日落收藏进蓝白之间",
    image:
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1000&q=85",
    size: "small",
  },
  {
    name: "南岛",
    country: "新西兰 · New Zealand",
    note: "去山海尽头，遇见旷野",
    image:
      "https://images.unsplash.com/photo-1469521669194-babb45599def?auto=format&fit=crop&w=1000&q=85",
    size: "small",
  },
  {
    name: "大理",
    country: "中国 · Yunnan",
    note: "风从洱海来，慢一点刚好",
    image:
      "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=85",
    size: "wide",
  },
];

const themes = [
  { title: "慢旅行", english: "SLOW DAYS", text: "留一点空白给风景和自己", image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=85" },
  { title: "海岛度假", english: "ISLAND ESCAPE", text: "在一片湛蓝里重新充电", image: "https://images.unsplash.com/photo-1507524066768-8b0f08d6e7aa?auto=format&fit=crop&w=900&q=85" },
  { title: "山野徒步", english: "WILD TRAILS", text: "把脚步交给山谷与星空", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85" },
  { title: "城市文化", english: "CITY STORIES", text: "从一间小店读懂一座城", image: "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?auto=format&fit=crop&w=900&q=85" },
];

export default function Home() {
  return (
    <main>
      <section className="hero" aria-label="行野旅行首页">
        <nav className="nav container" aria-label="主导航">
          <a className="brand" href="#top" aria-label="行野首页"><span>行野</span><small>XINGYE</small></a>
          <div className="nav-links">
            <a href="#destinations">目的地</a>
            <a href="#themes">旅行主题</a>
            <a href="#journal">行野手记</a>
          </div>
          <a className="nav-action" href="#destinations">开始探索 <span aria-hidden="true">↗</span></a>
        </nav>
        <div className="hero-content container" id="top">
          <p className="eyebrow light">TRAVEL SLOWLY · LIVE DEEPLY</p>
          <h1>发现下一段<br /><em>心之所向</em></h1>
          <p className="hero-copy">去看一场日落，住进一座小城，<br />让旅途成为生活最好的注脚。</p>
          <a className="primary-button" href="#destinations">探索目的地 <span aria-hidden="true">→</span></a>
        </div>
        <div className="hero-bottom container">
          <span>01 / 04</span><span className="hero-line" aria-hidden="true" /><span>精选旅程</span>
        </div>
      </section>

      <section className="intro container" id="journal">
        <div><p className="eyebrow">THE XINGYE WAY</p><h2>旅行不只是<br /><span>抵达远方。</span></h2></div>
        <div className="intro-copy"><p>我们相信，一次好的旅行，是在陌生的地方重新发现自己。行野为你收集那些值得专程出发的风景、味道与片刻。</p><a className="text-link" href="#themes">了解行野 <span aria-hidden="true">↗</span></a></div>
      </section>

      <section className="destinations section container" id="destinations">
        <div className="section-heading"><div><p className="eyebrow">WHERE TO NEXT</p><h2>去哪里，<em>由你决定。</em></h2></div><a className="text-link" href="#destinations">查看全部目的地 <span aria-hidden="true">↗</span></a></div>
        <div className="destination-grid">
          {destinations.map((destination) => <a className={`destination-card ${destination.size}`} href="#journal" key={destination.name} aria-label={`探索${destination.name}：${destination.note}`}>
            <img src={destination.image} alt={`${destination.name}风景`} />
            <div className="card-shade" /><div className="destination-meta"><p>{destination.country}</p><h3>{destination.name}</h3><span>{destination.note} <b aria-hidden="true">↗</b></span></div>
          </a>)}
        </div>
      </section>

      <section className="themes section" id="themes">
        <div className="container"><div className="section-heading"><div><p className="eyebrow">TRAVEL BY MOOD</p><h2>按你的<em>心情出发。</em></h2></div><p className="heading-note">不同的风景，<br />同一种热爱。</p></div>
          <div className="theme-grid">{themes.map((theme) => <a className="theme-card" href="#destinations" key={theme.title}><img src={theme.image} alt="" /><div className="theme-overlay" /><div className="theme-meta"><small>{theme.english}</small><h3>{theme.title}</h3><p>{theme.text}</p><span aria-hidden="true">↗</span></div></a>)}</div>
        </div>
      </section>

      <section className="closing container"><p className="eyebrow">READY WHEN YOU ARE</p><h2>下一站，<em>见。</em></h2><p>把想去的地方，变成正在路上的地方。</p><a className="primary-button dark" href="#destinations">打开行野地图 <span aria-hidden="true">→</span></a></section>

      <footer className="footer container"><a className="brand" href="#top"><span>行野</span><small>XINGYE</small></a><p>© 2025 XINGYE JOURNEYS · 让每一次出发都值得</p><div><a href="#journal">Instagram</a><a href="#journal">小红书</a></div></footer>
    </main>
  );
}
