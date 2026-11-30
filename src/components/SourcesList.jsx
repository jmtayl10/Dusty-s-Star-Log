const SOURCES = [
  { label: 'NASA: Star Types', url: 'https://science.nasa.gov/universe/stars/types/' },
  { label: 'NASA: Black Hole Basics', url: 'https://science.nasa.gov/universe/black-holes/' },
];

// The sources links in More Info.
export default function SourcesList() {
  return (
    <ul>
      {SOURCES.map((source) => (
        <li key={source.url}>
          <a href={source.url} className="source-link">
            {source.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
