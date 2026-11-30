import { Link } from 'react-router-dom';

/*The text card beside each life-stage image, helps 
to identify if it goes on the right of left of image to keep
the layout I had. Then it loads the information from the database using category.
*/
export default function CategoryCard({ category, side }) {
  return (
    <div className={`row-card${side}`}>
      <img src={category.image} alt={category.alt} className="mobile-img" />
      <Link to={`/star-log/${category.id}`} className="link-decor-black">
        {category.title}
      </Link>
      <p>{category.intro}</p>
      <p>Important things to note for the log entries:</p>
      <ul>
        {category.notes.map((note, i) => (
          <li key={i}>{note}</li>
        ))}
      </ul>
    </div>
  );
}
