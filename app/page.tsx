
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <header className="header">
        <div className="container navbar">
          <h2 className="logo">LU & AR</h2>

          <nav>
            <Link href="/">Գլխավոր</Link>
            <a href="#courses">Դասընթացներ</a>
            <a href="#about">Մեր մասին</a>
            <a href="#contact">Կապ</a>
          </nav>
        </div>
      </header>

      <section className="hero">
        <div className="hero-content">
          <span className="tag">Սովորիր ծրագրավորել</span>
          <h1>
            Քո ապագան սկսվում է
            <span> կոդից։</span>
          </h1>
          <p>
            Սովորիր ստեղծել գեղեցիկ կայքեր,
            զարգացրու մտածողությունդ և դարձիր
            ապագայի ծրագրավորող։
          </p>
          <a href="#courses" className="btn">
            Սկսել ուսումը
          </a>
        </div>

        <div className="hero-card">
          <div className="code-icon">{"</>"}</div>
          <h2>Hello, Developer!</h2>
          <p>HTML • CSS • JavaScript • React • Next.js</p>
          <div className="code-line">const future = Success;</div>
          <div className="code-line">console.log(future);</div>
        </div>
      </section>

      <section className="courses container" id="courses">
        <h2>Մեր դասընթացները</h2>
        <p className="section-text">
          Քայլ առ քայլ սովորիր ամենապահանջված տեխնոլոգիաները։
        </p>

        <div className="course-grid">
          <div className="course-card">
            <div className="course-icon">🌐</div>
            <h3>HTML & CSS</h3>
            <p>Ստեղծիր քո առաջին գեղեցիկ կայքերը։</p>
          </div>

          <div className="course-card">
            <div className="course-icon">⚡</div>
            <h3>JavaScript</h3>
            <p>Կայքերին հաղորդիր կենդանություն և ֆունկցիոնալություն։</p>
          </div>

          <div className="course-card">
            <div className="course-icon">⚛️</div>
            <h3>React & Next.js</h3>
            <p>Ստեղծիր ժամանակակից վեբ հավելվածներ։</p>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <h2>Սովորիր ստեղծելով</h2>
        <p>
          Մեզ մոտ սովորելը միայն տեսություն չէ։
          Յուրաքանչյուր աշակերտ աշխատում է իրական նախագծերի վրա։
        </p>
      </section>

      <footer id="contact">
        <h2>LU & AR Academy</h2>
        <p>Ստեղծիր այսօր, հաջողիր վաղը։</p>
        <p>© 2026 LU & AR  Բոլոր իրավունքները պաշտպանված են։</p>
      </footer>
    </main>
  );
}
