import { render, screen, fireEvent, waitForElementToBeRemoved } from '@testing-library/react';
import App from '../App';
import { vi } from 'vitest'
import testData from './APIReturn';

afterEach(() => vi.clearAllMocks());
beforeEach(() => vi.spyOn(global, 'fetch').mockResolvedValue({
  json: async () => testData,
} as Response));

describe('Testa a aplicação', async () => {

  test('Testa se a API é chamada assim que o site é carregado', () => {

    const mockApi = vi.spyOn(global, 'fetch')

    render(<App />);

    const API_URL = 'https://swapi.dev/api/planets';

    expect(mockApi).toHaveBeenCalled()
    expect(mockApi).toHaveBeenCalledWith(API_URL);
    expect(mockApi).toHaveBeenCalledTimes(1);
  });

  test('Testa se tem todos os inputs', async () => {
    render(<App />);

    await waitForElementToBeRemoved(screen.queryByText('Carregando...'))

    const nameInput = await screen.findByTestId('name-filter')
    const collumInput = await screen.findByTestId('column-filter')
    const comparisonInput = await screen.findByTestId('comparison-filter')
    const valueInput = await screen.findByTestId('value-filter')
    const filterBtn = await screen.findByTestId('button-filter')
    const removeFiltersBtn = await screen.findByTestId('button-remove-filters')

    expect(nameInput).toBeDefined()
    expect(nameInput).toHaveAttribute('type', 'text')
    expect(collumInput).toBeDefined()
    expect(collumInput).toContainHTML('select')
    expect(collumInput).toContainHTML('option')
    expect(collumInput).toHaveValue('population')
    expect(comparisonInput).toBeDefined()
    expect(comparisonInput).toContainHTML('select')
    expect(comparisonInput).toContainHTML('option')
    expect(comparisonInput).toHaveValue('maior que')
    expect(valueInput).toBeDefined()
    expect(valueInput).toHaveAttribute('type', 'number')
    expect(valueInput).toHaveValue(0)
    expect(filterBtn).toBeDefined()
    expect(filterBtn).toHaveAttribute('type', 'button')
    expect(filterBtn).toHaveTextContent('FILTRAR')
    expect(removeFiltersBtn).toBeDefined()
    expect(removeFiltersBtn).toHaveAttribute('type', 'button')
    expect(removeFiltersBtn).toHaveTextContent('Remover todos os filtros')

  });

  test('Verifica a tabela', async () => {
    render(<App />);

    await waitForElementToBeRemoved(screen.queryByText('Carregando...'))

    const table = screen.getByRole('table');
    const tableHeaderName = screen.getByText('Name')
    const tableHeaderRotation = screen.getByText('Rotation Period')
    const tableHeaderOrbital = screen.getByText('Orbital Period')
    const tableHeaderDiameter = screen.getByText('Diameter')
    const tableHeaderClimate = screen.getByText('Climate')
    const tableHeaderGravity = screen.getByText('Gravity')
    const tableHeaderTerrain = screen.getByText('Terrain')
    const tableHeaderSurface = screen.getByText('Surface Water')
    const tableHeaderPopulation = screen.getByText('Population')
    const tableHeaderFilms = screen.getByText('Films')
    const tableHeaderCreated = screen.getByText('Created')
    const tableHeaderEdited = screen.getByText('Edited')
    const tableHeaderUrl = screen.getByText('URL')

    expect(table).toBeDefined();
    expect(tableHeaderName).toBeDefined();
    expect(tableHeaderRotation).toBeDefined();
    expect(tableHeaderOrbital).toBeDefined();
    expect(tableHeaderDiameter).toBeDefined();
    expect(tableHeaderClimate).toBeDefined();
    expect(tableHeaderGravity).toBeDefined();
    expect(tableHeaderTerrain).toBeDefined();
    expect(tableHeaderSurface).toBeDefined();
    expect(tableHeaderPopulation).toBeDefined();
    expect(tableHeaderFilms).toBeDefined();
    expect(tableHeaderCreated).toBeDefined();
    expect(tableHeaderEdited).toBeDefined();
    expect(tableHeaderUrl).toBeDefined();

    expect(table).toContainElement(tableHeaderName)
    expect(table).toContainElement(tableHeaderRotation)
    expect(table).toContainElement(tableHeaderOrbital)
    expect(table).toContainElement(tableHeaderDiameter)
    expect(table).toContainElement(tableHeaderClimate)
    expect(table).toContainElement(tableHeaderGravity)
    expect(table).toContainElement(tableHeaderTerrain)
    expect(table).toContainElement(tableHeaderSurface)
    expect(table).toContainElement(tableHeaderPopulation)
    expect(table).toContainElement(tableHeaderFilms)
    expect(table).toContainElement(tableHeaderCreated)
    expect(table).toContainElement(tableHeaderEdited)
    expect(table).toContainElement(tableHeaderUrl)

  });

  test.skip('', async () => {
    render(<App />);

    await waitForElementToBeRemoved(screen.queryByText('Carregando...'))

    const nameInput = await screen.findByTestId('name-filter')



  });

  test.skip('', () => {
    render(<App />);

  });

  test.skip('', () => {
    render(<App />);

  });

})
