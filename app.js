const form = document.getElementById('formViagem');
const resultado = document.getElementById('resultado');

form.addEventListener('submit', e => {
  e.preventDefault();

  const preco       = parseFloat(document.getElementById('preco').value);
  const consumo     = parseFloat(document.getElementById('consumo').value);
  const distancia   = parseFloat(document.getElementById('distancia').value);

  if (![preco, consumo, distancia].every(v => v > 0)) {
    alert('Preencha todos os campos com valores maiores que zero.');
    return;
  }

  const litros  = distancia / consumo;
  const valor   = litros * preco;

  document.getElementById('litros').textContent = litros.toFixed(2);
  document.getElementById('valor').textContent   = valor.toLocaleString('pt-BR', { style:'currency', currency:'BRL' });

  resultado.hidden = false;
});
