import { Country } from "../types";

interface CountryCardProps { country: Country; }

export function CountryCard({ country }: CountryCardProps) {
  return (
    <div className="card mt-3" style={{ width: "18rem" }}>
      <div className="card-body text-center">
        <div style={{ fontSize: "3rem" }}>{country.emoji}</div>
        <h5 className="card-title mt-2">{country.name}</h5>
        <p className="card-text">
          Code : {country.code} <br />
          Continent : {country.continent?.name || "-"}
        </p>
      </div>
    </div>
  );
}
