import { useOutletContext, useParams } from 'react-router-dom';
import ImageRow from '../components/ImageRow';
import StarCard from '../components/StarCard';
import BackButton from '../components/BackButton';
import StatusMessage from '../components/StatusMessage';

/* Previously the renderCtagory function in my old project.
This uses some functions from the react-router as this 
page is a child to StarLagLayout. 
Category is how it idetifies which star type was chosen and displays the 
four stars from that category.
*/
export default function StagePage() {
  const categories = useOutletContext();
  const { stageId } = useParams();
  const category = categories.find((c) => c.id === stageId);

  // LLM sugggested an error incase there is a problem with a page. //
  if (!category) {
    return (
      <>
        <StatusMessage type="error" text="Dusty couldn't find that star type." />
        <BackButton to="/star-log" label="Back to all star types" />
      </>
    );
  }

  //identifies the photos needed depending on which category is currently selected.//
  const thumbnails = category.stars.map((s) => ({ src: s.thumb, alt: s.thumbAlt, credit: s.thumbCredit }));

  return (
    <>
      <h1 className="page-heading">{category.pageTitle}</h1>
      <ImageRow images={thumbnails} />
      <div className="row2">
        {category.stars.map((star) => (
          <StarCard key={star.id} categoryId={category.id} star={star} />
        ))}
      </div>
      <BackButton to="/star-log" label="Back to all star types" />
    </>
  );
}
