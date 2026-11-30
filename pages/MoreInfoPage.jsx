import MassTable from '../components/MassTable';
import SpectralClassTable from '../components/SpectralClassTable';
import SourcesList from '../components/SourcesList';

// Just my more info page, nothing fun, except my awesome drawing.//
export default function MoreInfoPage() {
  return (
    <>
      <h1 className="page-heading light">MORE INFO</h1>
      <div className="container">
        <div className="card">
          <img
            src="CSS/img/dustystretch.png"
            alt="Drawing of a green alien cat, wearing brown goggles and a red bandana."
            className="container-img"
          />
          <h2>Who is Dusty?</h2>
          <p>
            Dusty is my own original character. He&apos;s just an alien cat, who explores the galaxy
            alongside another space explorer named A-1206. I knew he would be a perfect fit for this
            website, so I made him the mascot! Dusty is a very loyal cat, the greatest buddy to travel
            the cosmos with. His name is inspired by Dusty, the cat from Gravity Rush that gives Kat
            her gravity-defying abilities.
          </p>
          <h2>How are stars born?</h2>
          <p>
            Stars are born inside a nebula, which is essentially a huge cloud of gas and dust. Once
            part of that cloud becomes dense enough, gravity pulls inwards and begins to collapse. The
            gas in the nebula heats up and forms a glowing core. This new protostar isn&apos;t a true
            star, but it&apos;s on the way to becoming one. Once this core reaches about 10 million K,
            it will start hydrogen fusing. That&apos;s when the star classifies into a main sequence
            star, the beginning of its lifetime. This process of main sequence can take hundreds of
            thousands to millions of years!
          </p>
          <h2>Mass decides fate.</h2>
          <p>A star&apos;s starting mass is the major factor in how it lives and how it ends.</p>
          <MassTable />
          <h2>Spectral Classes</h2>
          <p>Stars are sorted into classes by temperature using letter, going from hottest to coolest.</p>
          <SpectralClassTable />
          <h2>Sources and Image Credits</h2>
          <SourcesList />
        </div>
      </div>
    </>
  );
}
