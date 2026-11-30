import CreditText from './CreditText';

// The images and credits at the end of every StarDetailPage.//
export default function ImageRow({ images }) {
  return (
    <>
      <div className="row1">
        {images.map((image, i) => (
          <img key={`${image.src}-${i}`} src={image.src} alt={image.alt} className="row-img" />
        ))}
      </div>
      <div className="cred-row">
        {images.map((image, i) => (
          <p key={`${image.src}-${i}`} className="leftCred center-text">
            <CreditText text={image.credit} />
          </p>
        ))}
      </div>
    </>
  );
}
