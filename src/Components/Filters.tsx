import { useContext } from 'react';
import PlanetsContext from '../Context/PlanetsContext';
import { SearchFormType } from '../types';

function Filters() {
  const {
    filters,
    //  removeFilterFunc,
    //   removeAllFilters
  } = useContext(PlanetsContext);
  return (
    <div>
      <h4>Filtros</h4>
      {filters.map((f: SearchFormType, index: number) => (
        <div data-testid="filter" key={ index }>
          <span>{`${f.collum} ${f.comparison} ${f.value}`}</span>
          <button
            data-testid="button-remove-filters"
            type="button"
          // onClick={() => removeFilterFunc(f)}
          >
            Excluir
          </button>
        </div>
      ))}
      <button
        type="button"
        data-testid="button-remove-filters"
      // onClick={() => removeAllFilters(filters)}
      >
        Remover todos os filtros
      </button>
    </div>
  );
}

export default Filters;
