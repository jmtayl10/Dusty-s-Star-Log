// The card at the bottom of the landing page, just describing the entire website. //
export default function HomeAbout() {
  return (
    <div className="main-card">
      <img
        src="CSS/img/dusty3.png"
        alt="Dusty, the green alien cat, sitting with his head tilted. He has his signature goggles and red bandana."
        className="dusty-img"
      />
      <h2>What is Dusty&apos;s Star Log?</h2>
      <p>
        This website is dedicated to the learning and understanding of stellar evolution. This
        concept is better known as the lifecycle of stars. Dusty&apos;s Star Log will discuss
        various types of stars, from small to huge to extremes.
      </p>
      <p>
        Before you explore these stars, you must know that all stars begin in nebulae, which are
        clouds made up of gas and dust. Gravity will cause pockets within a nebula to collapse
        under their own weight. The material in the center of this collapse begins to heat up,
        bringing about a star in the making. After their birth, stars will live for millions to
        trillions of years! Finally, they die in a range of ways from fading away to exploding.
        This extraordinary cycle even contributes to the science behind where the atoms in our
        own bodies came from!
      </p>
      <p>
        Stellar evolution can be overwhelming. Dusty&apos;s Star Log breaks down stellar evolution
        through examples. These log entries will be small and consistent, making it easier to
        learn star types.
      </p>
      <ul>
        <li>Start by logging in to open your star log.</li>
        <li>Pick a life stage to explore: Main Sequence, Evolved Giants, Stellar Remnants, or Rare &amp; Extreme.</li>
        <li>Then pick a star type to read Dusty&apos;s log entry.</li>
      </ul>
    </div>
  );
}
