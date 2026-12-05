
import { useState } from "react";
import countriesData from "../data/countries.json";

function Home() {
  const [search, setSearch] = useState("");

  const countries = countriesData.countries;

  const filteredCountries = countries.filter((country) =>
    country.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="home">

      <h1>Explore Countries</h1>

      <p className="subtitle">
        Discover information about countries around the world.
      </p>

      <input
        type="text"
        placeholder="Search countries..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="country-container">

        {filteredCountries.length > 0 ? (
          filteredCountries.map((country) => (

            <div className="country-card" key={country.code}>
              <img
         src={`https://flagcdn.com/w320/${country.code.toLowerCase()}.png`}
         alt={`${country.name} flag`}
         />

              <div className="country-code">
                {country.code}
              </div>

              <h2>{country.name}</h2>

              <p>
                <strong>Capital:</strong> {country.capital}
              </p>

              <p>
                <strong>Region:</strong> {country.region}
              </p>

              <p>
                <strong>Population:</strong>{" "}
                {country.population.toLocaleString()}
              </p>

              <p>
                <strong>Currency:</strong> {country.currency}
              </p>

            </div>

          ))
        ) : (
          <p className="empty-message">
            No countries found!
          </p>
        )}

      </div>
    </div>
  );
}

export default Home;
