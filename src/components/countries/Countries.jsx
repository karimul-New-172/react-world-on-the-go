import React, { use, useState } from 'react';
import Country from '../country/Country';
import './countries.css'

const Countries = ({countryPromise}) => {
    const countriesData = use(countryPromise)
    const countries = countriesData.countries;

    const [visitedCountries, setVisitedCountries] = useState([]);
    const handleVisitedCountries = (country) => {
        const exists = visitedCountries.find(c => c.cca3 === country.cca3)
        if(!exists){
            setVisitedCountries([...visitedCountries, country])
        }
    }

    return (
        <div>
            <h1>Welcome to react worlds countries: {countries.length}</h1>
            <h3>Total visited countries: {visitedCountries.length}</h3>
            <ol>
                {
                    visitedCountries.map(country => <li key={country.cca3.cca3}>{country.name.common}</li>)
                }
            </ol>
            <div className='visited-flags'>
                {visitedCountries.map((country, index) => <img key={index} src={country.flags.flags.png}></img>)}
            </div>
            <div className='countries'>
                {countries.map((country, index) => <Country 
                key={index} 
                country={country}
                handleVisitedCountries={handleVisitedCountries}></Country>)}
            </div>
        </div>
    );
};

export default Countries;