import { useOutletContext } from 'react-router-dom';
import CategoryRow from '../components/CategoryRow';

/* Previously the renderStarLog function in my old project. This sets the first
four choices in the star log, the star life types.
*/
export default function StarLogPage() {
  const categories = useOutletContext();

  return (
    <>
      <h1 className="page-heading light">CHOOSE FROM DUSTY&apos;S STAR LOG</h1>
      <p className="page-instructions">
        Pick a stage of a star&apos;s life to see the star types Dusty has logged.
      </p>
      {categories.map((category, i) => (
        <CategoryRow key={category.id} category={category} imageOnLeft={i % 2 === 0} />
      ))}
    </>
  );
}
