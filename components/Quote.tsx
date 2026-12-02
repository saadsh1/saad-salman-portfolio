export default function Quote() {
  return (
    <section className="quote">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt="professional philosophy"
        loading="lazy"
        src="/images/quote.webp"
        width={1448}
        height={1086}
      />
      <div className="quote-content">
        <div className="eyebrow">A development perspective</div>
        <h2>Good design. Better code. Meaningful experiences.</h2>
        <p>Design • Development • Performance</p>
      </div>
    </section>
  );
}
