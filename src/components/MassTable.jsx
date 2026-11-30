// The mass table for the More Info page. //
const MASS_ROWS = [
  { mass: 'Under 0.08', path: 'Never starts hydrogen fusion.', result: 'Brown Dwarf' },
  { mass: '0.08 to 0.5', path: 'Very long main sequence life', result: 'White Dwarf (in the far future)' },
  { mass: '0.5 to 8', path: 'Giant phase, sheds outer layers.', result: 'White Dwarf' },
  { mass: '8 to 20', path: 'Supergiant, then supernova', result: 'Neutron Star' },
  { mass: 'Above 20', path: 'Very short life, then supernova or collapse.', result: 'Black Hole' },
];

export default function MassTable() {
  return (
    <table>
      <thead>
        <tr>
          <th>Starting Mass</th>
          <th>Likely Path</th>
          <th>End Result</th>
        </tr>
      </thead>
      <tbody>
        {MASS_ROWS.map((row) => (
          <tr key={row.mass}>
            <td>{row.mass}</td>
            <td>{row.path}</td>
            <td>{row.result}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
