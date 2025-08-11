import './App.css';
import { useState, useEffect } from 'react';
import Table from './Components/Table';
import PlanetsContext from './Context/PlanetsContext';
import { PlanetType, SearchFormType } from './types';
import Loading from './Components/Loading';
import Filters from './Components/Filters';

function App() {
  const [isLoading, setLoading] = useState<boolean>(true);
  const [planets, setPlanets] = useState<PlanetType[]>([]);
  const [filteredPlanets, setFilteredPlanets] = useState<PlanetType[]>([]);
  const [searchForm, setSearchForm] = useState({
    collum: 'population',
    comparison: 'maior que',
    value: '0',
  } as SearchFormType);
  const [
    filterByNumericValues,
    setFilterByNumericValues,
  ] = useState<SearchFormType[]>([]);
  const [collumValues, setCollumValues] = useState<string[]>([
    'population', 'orbital_period', 'diameter', 'rotation_period', 'surface_water',
  ]);
  // const [planetsToRemove, setPlanetsToRemove] = useState<PlanetType[]>([]);

  useEffect(() => {
    const requestAPI = async () => {
      const endpointAPI = 'https://swapi.dev/api/planets';
      const response = await fetch(endpointAPI);
      const { results } = await response.json();
      results.map((planet: any) => delete planet.residents);
      setPlanets(results);
      setFilteredPlanets(results);
      setLoading(false);
    };
    requestAPI();
  }, []);

  const handleChange = ({ target: { name, value } }: any) => {
    setSearchForm((prev) => ({ ...prev, [name]: value.toLowerCase() }));
    const filterPlanetsByName = planets
      .filter((planet: PlanetType) => planet.name
        .toLowerCase().includes(value.toLowerCase()));
    if (name === 'name') setFilteredPlanets(filterPlanetsByName);
  };

  const handleClick = () => {
    const { collum, comparison, value } = searchForm;

    if (comparison === 'maior que') {
      const filterPlanets = filteredPlanets
        .filter((planet: any) => Number(planet[collum]) > Number(value));
      setFilteredPlanets(filterPlanets);
      setFilterByNumericValues((prev: any) => ([...prev, searchForm]));
    } else if (comparison === 'menor que') {
      const filterPlanets = filteredPlanets
        .filter((planet: any) => Number(planet[collum]) < Number(value));
      setFilteredPlanets(filterPlanets);
      setFilterByNumericValues((prev: any) => ([...prev, searchForm]));
    } else {
      const filterPlanets = filteredPlanets
        .filter((planet: any) => Number(planet[collum]) === Number(value));
      setFilteredPlanets(filterPlanets);
      setFilterByNumericValues((prev: any) => ([...prev, searchForm]));
    }
    const filterCollum = collumValues.filter((col: string) => col !== collum && col);
    setCollumValues(filterCollum);
    setSearchForm((prev: any) => ({ ...prev, collum: filterCollum[0] }));
  };

  // const removeFilterFunc = (filter: any) => {
  //   const removedFilter = filterByNumericValues.filter((f: any) => f !== filter && f);
  //   setFilterByNumericValues([...removedFilter]);
  //   setCollumValues((prev: any) => ([...prev, filter.collum]));
  //   setFilteredPlanets(planets);

  //   planets.map((planet: any) => {
  //     filterByNumericValues.map((filter: any) => {
  //       const { collum, comparison, value } = filter;
  //       if (comparison === 'maior que') {
  //         const planetToRemove = Number(planet[collum]) <= Number(value) && planet;
  //         setPlanetsToRemove((prev: any) => ([...prev, planetToRemove]));
  //         console.log(Number(planet[collum]) <= Number(value));
  //       } else if (comparison === 'menor que') {
  //         const planetToRemove = Number(planet[collum]) >= Number(value) && planet;
  //         setPlanetsToRemove((prev: any) => ([...prev, planetToRemove]));
  //         console.log(Number(planet[collum]) >= Number(value));
  //       } else {
  //         const planetToRemove = Number(planet[collum]) !== Number(value) && planet;
  //         setPlanetsToRemove((prev: any) => ([...prev, planetToRemove]));
  //         console.log(Number(planet[collum]) !== Number(value));
  //       }
  //     });
  //   });

  //   setTimeout(() => {
  //     planetsToRemove.map((planet: any) => {
  //       setFilteredPlanets((prev: any) => ([...prev, ...filteredPlanets.filter((p: any) => p !== planet && p)]));
  //     });
  //   }, 300);

  //   setTimeout(
  //     () => {
  //       console.log(planetsToRemove);
  //       console.log(filteredPlanets);
  //     },
  //     500,
  //   );
  // };

  // const removeAllFilters = (filter: any) => {
  //   const filterNames = filter.map((f: any) => f.collum);
  //   setFilterByNumericValues([]);
  //   setCollumValues((prev: any) => ([...prev, ...filterNames]));
  //   setFilteredPlanets(planets);
  //   setPlanetsToRemove([]);
  // };

  const { collum, comparison, value } = searchForm;

  return (
    isLoading ? <Loading /> : (
      <PlanetsContext.Provider
        value={ {
          planets: filteredPlanets || planets,
          searchForm,
          filters: filterByNumericValues,
          // removeFilterFunc,
          // removeAllFilters,
        } }
      >
        <h1>Projeto StarWars - Trybe</h1>
        <form>
          <input
            name="name"
            type="text"
            placeholder="Pesquisar"
            onChange={ handleChange }
            data-testid="name-filter"
          />
          <label>
            Coluna:
            <select
              value={ collum }
              name="collum"
              data-testid="column-filter"
              onChange={ handleChange }
            >
              {collumValues.map((col: string, index: number) => (
                <option key={ index } value={ col }>{col}</option>
              ))}
            </select>
          </label>
          <label>
            Operador:
            <select
              value={ comparison }
              name="comparison"
              data-testid="comparison-filter"
              onChange={ handleChange }
            >
              <option value="maior que">maior que</option>
              <option value="menor que">menor que</option>
              <option value="igual a">igual a</option>
            </select>
          </label>
          <input
            value={ value }
            type="number"
            name="value"
            data-testid="value-filter"
            onChange={ handleChange }
          />
          <button
            type="button"
            data-testid="button-filter"
            onClick={ handleClick }
          >
            FILTRAR
          </button>
        </form>
        <Filters />
        <Table />
      </PlanetsContext.Provider>
    )
  );
}

export default App;
