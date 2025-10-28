import { useQuery } from "@apollo/client";
import { CountriesTable } from "../components/CountriesTable";
import { GET_ALL_COUNTRIES } from "../api/countries/getAllCountries";
import { AddCountryForm } from "../components/forms/AddCountryForm";

export function HomePage() {
  
  const { data, loading, error } = useQuery(GET_ALL_COUNTRIES);
  if (loading) {
    return <p>Chargement des pays en cours</p>;
  }
  if (error) {
    return <p>Erreur : error.message</p>;
  }

  return (
    <div className="container mt-5">
      <h3>Liste des pays</h3>
      <div className="container">
        <div className="border p-4">
          <AddCountryForm/>
        </div>
        <CountriesTable countries={data.countries} />
      </div>
    </div>
  );
}
