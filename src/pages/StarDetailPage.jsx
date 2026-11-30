import CreditText from '../components/CreditText';
import { useOutletContext, useParams } from 'react-router-dom';
import ImageRow from '../components/ImageRow';
import BackButton from '../components/BackButton';
import StatusMessage from '../components/StatusMessage';

/* Previously the renderStar function in my old project. Uses categories to identify 
the currently selected star stage and exact star chosen. Uses outletContext as this 
page is a child to StarLogLayout.//
*/
export default function StarDetailPage() {
  const categories = useOutletContext();
  const { stageId, starId } = useParams();
  const category = categories.find((c) => c.id === stageId);
  const star = category?.stars.find((s) => s.id === starId);

  // LLM suggested an errror for a bad page. //
  if (!star) {
    return (
      <>
        <StatusMessage type="error" text="Dusty couldn't find that star." />
        <BackButton to={category ? `/star-log/${category.id}` : '/star-log'} label="Back to star choices" />
      </>
    );
  }

  const [firstImage] = star.images;

  return (
    <>
      <h1>
        {category.title}: {star.name}
      </h1>
      <div className="main-card">
        {firstImage && <img src={firstImage.src} alt={firstImage.alt} className="mobile-img" />}
        {firstImage && <p className="mobile-cred"><CreditText text={firstImage.credit} /></p>}
        <h2 className="underline-heading">Dusty&apos;s Log Entry:</h2>
        <ul>
          {star.entry.map((e) => (
            <li key={e.label}>
              {e.label}: {e.value}
            </li>
          ))}
        </ul>
        {star.description.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
      <ImageRow images={star.images} />
      <BackButton to={`/star-log/${category.id}`} label="Back to star choices" />
    </>
  );
}
