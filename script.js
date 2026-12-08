'use strict';
// CONFIGURAÇÃO: coloque seu WhatsApp com código do país e DDD, somente números.
// Exemplo de formato: 55 + DDD + número. Não deixe um número fictício publicado.
const numeroWhatsApp = '';
const mensagemWhatsApp = 'Olá! Gostaria de um orçamento para um cardápio digital personalizado.';
const aviso = document.querySelector('#aviso-contato');
document.querySelectorAll('.whatsapp').forEach(botao => {
  if (/^\d{12,15}$/.test(numeroWhatsApp)) {
    botao.href = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagemWhatsApp)}`;
    botao.target = '_blank'; botao.rel = 'noopener';
  } else {
    botao.addEventListener('click', () => {
      aviso.hidden = false;
      aviso.textContent = 'Contato ainda não configurado. Informe o número comercial em script.js.';
    });
  }
});
// MENU MOBILE: abre e fecha, inclusive ao selecionar uma seção.
const menu = document.querySelector('#menu');
const alternador = document.querySelector('.menu-toggle');
function definirMenu(aberto) {
  menu.classList.toggle('aberto', aberto);
  alternador.setAttribute('aria-expanded', String(aberto));
  alternador.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
  alternador.textContent = aberto ? '×' : '☰';
}
alternador.addEventListener('click', () => definirMenu(!menu.classList.contains('aberto')));
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => definirMenu(false)));
document.addEventListener('keydown', evento => { if (evento.key === 'Escape') definirMenu(false); });
// CARROSSEL: usa rolagem nativa, portanto também funciona por toque.
const faixa = document.querySelector('.carrossel');
const anterior = document.querySelector('.anterior');
const proximo = document.querySelector('.proximo');
const indicadores = document.querySelector('.indicadores');
const movimentoReduzido = matchMedia('(prefers-reduced-motion: reduce)');
function passo() { return faixa.firstElementChild.getBoundingClientRect().width + 18; }
function mover(posicao) { faixa.scrollTo({left:posicao,behavior:movimentoReduzido.matches?'auto':'smooth'}); }
function atualizar() {
  const limite = Math.max(0, faixa.scrollWidth - faixa.clientWidth);
  anterior.disabled = faixa.scrollLeft < 3;
  proximo.disabled = faixa.scrollLeft >= limite - 3;
  const pontos = Math.ceil(limite / passo()) + 1;
  if (indicadores.children.length !== pontos) {
    indicadores.replaceChildren();
    for (let i=0;i<pontos;i++) {
      const ponto = document.createElement('button');
      ponto.setAttribute('aria-label', `Posição ${i+1}`);
      ponto.addEventListener('click', () => mover(i*passo()));
      indicadores.append(ponto);
    }
  }
  const ativo = proximo.disabled ? pontos-1 : Math.round(faixa.scrollLeft/passo());
  [...indicadores.children].forEach((ponto,i) => { ponto.classList.toggle('ativo', i===ativo); ponto.setAttribute('aria-current',i===ativo?'true':'false'); });
}
anterior.addEventListener('click', () => mover(faixa.scrollLeft-passo()));
proximo.addEventListener('click', () => mover(faixa.scrollLeft+passo()));
faixa.addEventListener('scroll', atualizar, {passive:true});
window.addEventListener('resize', atualizar);
window.addEventListener('load', atualizar);
atualizar();
// ANIMAÇÕES: o conteúdo permanece visível mesmo sem JavaScript.
if ('IntersectionObserver' in window && !movimentoReduzido.matches) {
  const observador = new IntersectionObserver(entradas => entradas.forEach(entrada => {
    if (entrada.isIntersecting) { entrada.target.classList.add('revelar'); observador.unobserve(entrada.target); }
  }), {threshold:.12});
  document.querySelectorAll('.beneficios, .portfolio, .processo-grid, .contato').forEach(secao => observador.observe(secao));
}
document.querySelector('#ano').textContent = new Date().getFullYear();
