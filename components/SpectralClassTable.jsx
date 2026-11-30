// The table in More Info, showcasing spectral classes and what each means.//
const SPECTRAL_ROWS = [
  { star: 'O', color: 'Blue', temp: '33,000+', share: 'Extremely rare' },
  { star: 'B', color: 'Blue-white', temp: '10,000 - 33,000+', share: 'About 0.1%' },
  { star: 'A', color: 'White', temp: '7,300 - 10,000', share: 'About 0.6%' },
  { star: 'F', color: 'Yellow-white', temp: '6,000 - 7,300', share: 'About 3%' },
  { star: 'G', color: 'Yellow', temp: '5,300 - 6,000', share: 'About 8%' },
  { star: 'K', color: 'Orange', temp: '3,900 - 5,300', share: 'About 12%' },
  { star: 'M', color: 'Red', temp: '2,300 - 3,900', share: 'About 76%' },
];

export default function SpectralClassTable() {
  return (
    <table>
      <thead>
        <tr>
          <th>Class</th>
          <th>Color</th>
          <th>Surface Temp</th>
          <th>Percentage of Main Sequence Stars</th>
        </tr>
      </thead>
      <tbody>
        {SPECTRAL_ROWS.map((row) => (
          <tr key={row.star}>
            <td>{row.star}</td>
            <td>{row.color}</td>
            <td>{row.temp}</td>
            <td>{row.share}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
