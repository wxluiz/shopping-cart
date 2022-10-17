// Esse tipo de comentário que estão antes de todas as funções são chamados de JSdoc,
// experimente passar o mouse sobre o nome das funções e verá que elas possuem descrições! 

// Fique a vontade para modificar o código já escrito e criar suas próprias funções!

const cart = document.querySelector('.cart__items');

const somaTudo = () => {
  const total = document.querySelector('.total-price');
  const carrin = cart.children;
  const array = Array.from(carrin);
  const arrayDePreços = [];
  array.forEach((element) => {
    const preco = element.innerHTML.split('$');
    arrayDePreços.push(preco[1]);
  });
  const preçoTotal = arrayDePreços.reduce((acc, curr) => acc + Number(curr), 0);
  if (cart.innerHTML.length > 0) {
    total.innerHTML = `Total: R$ ${preçoTotal}`;
  } else {
    total.innerHTML = 'Total: R$ 0,00';
  }
  console.log(arrayDePreços);
};

const carregando = () => {
  const load = document.querySelector('.load');
  const texto = document.createElement('span');
  texto.innerHTML = 'carregando...';
  texto.className = 'loading';
  load.appendChild(texto);
};

const removeCarregando = () => {
  const load = document.querySelector('.load');
  load.innerHTML = '';
};
/**
 * Função responsável por criar e retornar o elemento de imagem do produto.
 * @param {string} imageSource - URL da imagem.
 * @returns {Element} Elemento de imagem do produto.
 */
const createProductImageElement = (imageSource) => {
  const img = document.createElement('img');
  img.className = 'item__image';
  img.src = imageSource;
  return img;
};

/**
 * Função responsável por criar e retornar qualquer elemento.
 * @param {string} element - Nome do elemento a ser criado.
 * @param {string} className - Classe do elemento.
 * @param {string} innerText - Texto do elemento.
 * @returns {Element} Elemento criado.
 */
const createCustomElement = (element, className, innerText) => {
  const e = document.createElement(element);
  e.className = className;
  e.innerText = innerText;
  return e;
};

const removeAndSave = (item) => {
  item.remove();
  const allItemsCart = document.querySelectorAll('.cart__item');
  if (allItemsCart.length > 0) {
    const cartHTML = cart.innerHTML;
    saveCartItems(cartHTML);
  } else {
    localStorage.clear();
  }
  somaTudo();
};

const removeItemsCart = () => {
  const allItemsCart = document.querySelectorAll('.cart__item');
  if (allItemsCart.length > 0) {
    allItemsCart.forEach((item) => {
      item.addEventListener('click', () => removeAndSave(item));
    });
  }
};

const cartItemClickListener = (event) => {
  event.target.remove();
  somaTudo();
};

/**
 * Função responsável por criar e retornar o elemento do produto.
 * @param {Object} product - Objeto do produto. 
 * @param {string} product.id - ID do produto.
 * @param {string} product.title - Título do produto.
 * @param {string} product.thumbnail - URL da imagem do produto.
 * @returns {Element} Elemento de produto.
 */

 const createCartItemElement = ({ id, title, price }) => {
  const li = document.createElement('li');
  li.className = 'cart__item';
  li.innerText = `ID: ${id} | TITLE: ${title} | PRICE: $${price}`;
  li.addEventListener('click', cartItemClickListener);
  return li;
};

 const getCartItem = async (event) => {
  carregando();
  const produto = event.target.parentNode.firstChild.innerText;
  const item = await fetchItem(produto);
  cart.appendChild(createCartItemElement(item));
  const itemsCart = cart.innerHTML;
  saveCartItems(itemsCart);
  somaTudo();
  removeCarregando();
};

const createProductItemElement = ({ id, title, thumbnail }) => {
  const butaos = document.querySelectorAll('.item__add');
  const section = document.createElement('section');
  section.className = 'item';

  section.appendChild(createCustomElement('span', 'item_id', id));
  section.appendChild(createCustomElement('span', 'item__title', title));
  section.appendChild(createProductImageElement(thumbnail));
  section.appendChild(createCustomElement('button', 'item__add', 'Adicionar ao carrinho!'));
  
  butaos.forEach((butao) => {
  butao.addEventListener('click', getCartItem);
});
  return section;
};

/**
 * Função que recupera o ID do produto passado como parâmetro.
 * @param {Element} product - Elemento do produto.
 * @returns {string} ID do produto.
 */
const getIdFromProductItem = (product) => product.querySelector('span.id').innerText;

/**
 * Função responsável por criar e retornar um item do carrinho.
 * @param {Object} product - Objeto do produto.
 * @param {string} product.id - ID do produto.
 * @param {string} product.title - Título do produto.
 * @param {string} product.price - Preço do produto.
 * @returns {Element} Elemento de um item do carrinho.
 */

const dadosProdutos = async () => {
  carregando();
  const produtos = await fetchProducts('computador');
  const { results } = produtos;
  const productList = document.querySelector('.items');
  const resultado = results.forEach((produto) => {
    productList.appendChild(createProductItemElement(produto));
  });
  removeCarregando();
  return resultado;
};

const botaoLimpar = () => {
  const botao = document.querySelector('.empty-cart');
  botao.addEventListener('click', () => {
    cart.innerHTML = '';
    somaTudo();
    localStorage.clear();
  });
};

window.onload = () => {
dadosProdutos();
if (localStorage.length > 0) {
  const recovery = getSavedCartItems();
  cart.innerHTML = recovery;
}
removeItemsCart();
somaTudo();
botaoLimpar();
};