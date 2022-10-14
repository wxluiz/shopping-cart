const localStorageSimulator = require('../mocks/localStorageSimulator');
const saveCartItems = require('../helpers/saveCartItems');

localStorageSimulator('setItem');

describe('3 - Teste a função saveCartItems', () => {
  // implemente seus testes aqui

  it('Verifica se ao executar \'saveCartItems\' com um cartItem como argumento, o método localStorage.setItem é chamado', async () => {
    await saveCartItems('ID: MLB1591046018 | TITLE: Computador Concórdia I3 9100f 8gb Ddr4 Ssd 120gb | PRICE: $2307.76');
    expect(localStorage.setItem).toHaveBeenCalled();
    expect(localStorage.setItem).toHaveBeenCalledWith('cartItems', 'ID: MLB1591046018 | TITLE: Computador Concórdia I3 9100f 8gb Ddr4 Ssd 120gb | PRICE: $2307.76');
  })
});
