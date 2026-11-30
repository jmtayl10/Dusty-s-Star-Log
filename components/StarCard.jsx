import CreditText from './CreditText';
import { Link } from 'react-router-dom';

// The image and card for each star when a star type is selected. This is the row of all four stars.//
export default function StarCard({ categoryId, star }) {
  return (
    <div className="row-card">
      <img src={star.thumb} alt={star.thumbAlt} className="mobile-img" />
      <p className="mobile-cred"><CreditText text={star.thumbCredit} /></p>
      <Link to={`/star-log/${categoryId}/${star.id}`} className="link-decor-black">
        {star.name}
      </Link>
      <p className="center-text">{star.summary}</p>
    </div>
  );
}
