import { useQuery } from "@apollo/client";
import { useParams } from "react-router-dom";
import { GET_COUNTRY_BY_CODE } from "../api/countries/getCountryByCode";
import { CountryCard } from "../components/CountryCard";

export function CountryDetailsPage () {
    const { code } = useParams<{ code: string }>();

    if (!code) return <p>Pays introuvable.</p>;

    const { data, loading, error } = useQuery(GET_COUNTRY_BY_CODE, {
        variables: { code },
    });

    if (loading) return <p>Chargement du pays...</p>;
    if (error) return <p>Erreur : {error.message}</p>;
    
    const country = data.country;

    return (
        
        <div className="container mt-5 d-flex flex-column align-items-center">            
            <h3>{country.name}</h3>
            <CountryCard country={country} />
        </div>

    )
}