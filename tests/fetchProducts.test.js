require('../mocks/fetchSimulator');
const { expect } = require('expect');
const { fetchProducts } = require('../helpers/fetchProducts');
const computadorSearch = require('../mocks/search');

describe('1 - Teste a função fetchProducts', () => {
  // implemente seus testes aqui
  it('Verifica se \'fetchProducts\' é uma função', () => {
    expect(typeof fetchProducts).toBe('function')
  });

  it('Verifica se fetch foi chamada com a url correta', async () => {
    const url = 'https://api.mercadolibre.com/sites/MLB/search?q=computador';
    await fetchProducts('computador');
    expect(fetch).toHaveBeenCalled();
    expect(fetch).toHaveBeenCalledWith(url);
  })

  it('Verifica se a função fetchProducts retorna uma estrutura igual ao objeto \'computadorSearch\'', async () => {
    expect(await fetchProducts('computador')).toEqual(computadorSearch);
  })

  it('Verifica se ao chamar a função \'fetchProducts\' sem agumento retorna uma mensagem de erro', async () => {
    const fail = await fetchProducts();
    expect(fail).toEqual(new Error('You must provide an url'));
  })
});
