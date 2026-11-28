/* الـ hero: صورة ثابتة بدل الفيديو، حتى يبقى الموقع خفيفاً ضمن الاستضافة المجانية. */

export default function Hero() {
  return (
    <section className="hero">
      <img src="/media/hero-poster.jpg" alt="أيهم في متجر GENIUS" fetchPriority="high" />
    </section>
  );
}
