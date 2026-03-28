import React, { useState } from 'react';
import './country.css'

const Country = ({country, handleVisitedCountries}) => {
    const [visited, setVisited] = useState(false);

    const handleVisited = () => {
        // setVisited(true)

        // if(visited){
        //     setVisited(false)
        // }
        // else{
        //     setVisited(true);
        // }

        setVisited(visited ? false : true);

        // setVisited(!visited);
        handleVisitedCountries(country);
    }
    return (
        <div className={`country ${visited && 'country-visited'}`}>
            <img className='responsive-img' src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h3>name: {country.name.common}</h3>
            <p>Population: {country.population.population}</p>
            <p>Area: {country.area.area} | {country.area.area > 300000 ? 'Big country' : 'Small country'}</p>
            <button onClick={handleVisited}>{visited ? 'Visited' : 'Not Visited'}</button>
        </div>
    );
};

export default Country;