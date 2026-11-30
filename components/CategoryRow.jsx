import CreditText from './CreditText';
import CategoryCard from './CategoryCard';

/*
  Goes along with CategoryCard to help identify that if an image is on the left, 
  then the card is on the right. If the image is on the right, the card is on the left.
*/
export default function CategoryRow({ category, imageOnLeft }) {
  const image = (
    <img
      src={category.image}
      alt={category.alt}
      className={imageOnLeft ? 'row-imgleft' : 'row-imgright'}
    />
  );
  const card = <CategoryCard category={category} side={imageOnLeft ? 'right' : 'left'} />;

  return (
    <>
      <div className="row">
        {imageOnLeft ? (
          <>
            {image}
            {card}
          </>
        ) : (
          <>
            {card}
            {image}
          </>
        )}
      </div>
      <div className={imageOnLeft ? 'cred-leftRow' : 'cred-rightRow'}>
        <p className={imageOnLeft ? 'leftCred' : 'rightCred'}>IMAGE CREDIT: <CreditText text={category.credit} /></p>
      </div>
    </>
  );
}
