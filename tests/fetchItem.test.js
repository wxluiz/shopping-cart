require('../mocks/fetchSimulator');
const { fetchItem } = require('../helpers/fetchItem');
const item = require('../mocks/item');

describe('2 - Teste a função fetchItem', () => {
  // implemente seus testes aqui
  it('Verifica se \'fetchItem\' é uma função', () => {
    expect(typeof fetchItem).toBe('function')
  });

  it('Verifica se fetch foi chamada com a url correta', async () => {
    const url = 'https://api.mercadolibre.com/items/MLB1615760527';
    await fetchItem('MLB1615760527');
    expect(fetch).toHaveBeenCalled();
    expect(fetch).toHaveBeenCalledWith(url);
  })

  it('Verifica se a função fetchItem retorna uma estrutura igual ao objeto \'item\'', async () => {
    expect(await fetchItem('MLB1615760527')).toEqual(item);
  })

  it('Verifica se ao chamar a função \'fetchItem\' sem agumento retorna uma mensagem de erro', async () => {
    const fail = await fetchItem();
    expect(fail).toEqual(new Error('You must provide an url'));
  })
});
