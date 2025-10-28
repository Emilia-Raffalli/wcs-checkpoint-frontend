import { useState } from "react";
import { Country } from "../../types";
import { ADD_COUNTRY } from "../../api/countries/addCountry";
import { useMutation, useQuery } from "@apollo/client";
import { GET_ALL_COUNTRIES } from "../../api/countries/getAllCountries";
import { GET_ALL_CONTINENTS } from "../../api/continents/getAllContients";


export function AddCountryForm() {
    const [formData, setFormData] = useState({
        name: "",
        code: "",
        emoji: "",
        continentId: ""
    });

    const { data: continentsData, loading: continentsLoading } = useQuery(GET_ALL_CONTINENTS);
    
    const [addCountry, { loading, error }] = useMutation<Country>(
        ADD_COUNTRY,
        {
        refetchQueries: [{ query: GET_ALL_COUNTRIES }], 
        awaitRefetchQueries: true,
        onCompleted: (data: Country) => { // onCompleted : callback fourni par Apollo Client
            console.log("Pays crée :", data.name);      
            setFormData({ name: "", code: "", emoji: "", continentId: "" }); 
        },
        }
    );

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData((prev) => ({
        ...prev,
        [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        try {
        await addCountry({ variables: { 
            data: {
                name: formData.name,
                code: formData.code,
                emoji: formData.emoji,
                continent: formData.continentId ? { id: parseInt(formData.continentId) } : null
            } 
            } 
        });
        } catch (err) {
        console.error(err);
        }
    };

  return (
    <form onSubmit={handleSubmit}>
      <div className="row g-2">
        <div className="col-md-3">
          <input
            type="text"
            name="name"
            placeholder="Nom"
            value={formData.name}
            onChange={handleChange}
            className="form-control"
          />
        </div>
        <div className="col-md-2">
          <input
            type="text"
            name="code"
            placeholder="Code"
            value={formData.code}
            onChange={handleChange}
            className="form-control"
          />
        </div>
        <div className="col-md-2">
          <input
            type="text"
            name="emoji"
            placeholder="Emoji"
            value={formData.emoji}
            onChange={handleChange}
            className="form-control"
          />
        </div>
        <div className="col-md-2">
          <select
            name="continentId"
            value={formData.continentId}
            onChange={handleChange}
            className="form-select"
          >
            <option value="">Sélectionner un continent</option>
                {continentsData?.continents.map((continent:any) => (
                <option key={continent.id} value={continent.id}>
                    {continent.name}
                </option>
                ))}
          </select>
        </div>
        <div className="col-md-2">
            <button type="submit" disabled={loading} className="btn btn-primary">
                {loading ? "Ajout en cours..." : "Ajouter"}
            </button>
            {error && <p className="text-danger mt-2">{error.message}</p>}
        </div>
      </div>
    </form>
  );
}
