import { Link } from "react-router-dom";
import { Country } from "../types";


interface CountriesTableProps {
  countries: Country[];
}

export function CountriesTable({ countries }: CountriesTableProps) {
  return (
    
    <div className="table-responsive mt-4">
      <table className="table table-striped table-hover">
        <thead className="thead-dark">
          <tr>
            <th scope="col">#</th>
            <th scope="col">Code</th>
            <th scope="col">Nom</th>
            <th scope="col">Emoji</th>
            <th scope="col">Continent</th>
          </tr>
        </thead>
        <tbody>
          {countries.map((country, index) => (
            <tr key={country.id}>
              <th scope="row">{index + 1}</th>
              <td>{country.code}</td>
              <td><Link to={`/country/${country.code}`}>{country.name}</Link></td>
              <td>{country.emoji}</td>
              <td>{country.continent?.name || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

  );

}
