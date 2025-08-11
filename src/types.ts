export type PlanetType = {
  climate: string,
  created: string,
  diameter: string,
  edited: string,
  films: string[],
  gravity: string,
  name: string,
  orbital_period: string,
  population: string,
  rotation_period: string,
  surface_water: string,
  terrain: string,
  url: string
};

export type SearchFormType = {
  name: string,
  collum: string,
  comparison: string,
  value: string,
};

export type PlanetsContextType = {
  planets: PlanetType[],
  searchForm: SearchFormType,
  filters: SearchFormType[],
  // removeFilterFunc: (obj: SearchFormType) => void,
  // removeAllFilters: (obj: SearchFormType[]) => void,
};
