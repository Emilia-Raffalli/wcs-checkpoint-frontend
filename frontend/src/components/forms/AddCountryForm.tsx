import { useState } from "react";
import { Country } from "../../types";
import { ADD_COUNTRY } from "../../api/countries/addCountry";
import { useMutation } from "@apollo/client";
import { GET_ALL_COUNTRIES } from "../../api/countries/getAllCountries";

export function AddCountryForm() {
    const [formData, setFormData] = useState({
        name: "",
        code: "",
        emoji: "",
    });

    const [addCountry, { loading, error }] = useMutation<Country>(
        ADD_COUNTRY,
        {
        refetchQueries: [{ query: GET_ALL_COUNTRIES }], 
        awaitRefetchQueries: true,
        onCompleted: (data: Country) => { // onCompleted : callback fourni par Apollo Client
            console.log("Pays crée :", data.name);      
            setFormData({ name: "", code: "", emoji: "" }); 
        },
        }
    );

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData((prev) => ({
        ...prev,
        [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        try {
        await addCountry({ variables: { 
            data: formData,
            continent: null, } });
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
            <button type="submit" disabled={loading} className="btn btn-primary">
                {loading ? "Ajout en cours..." : "Ajouter"}
            </button>
            {error && <p className="text-danger mt-2">{error.message}</p>}
        </div>
      </div>
    </form>
  );
}
