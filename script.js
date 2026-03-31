  const form = document.getElementById('formMatricula');
  const msg = document.getElementById('msg');

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    const nome = document.getElementById('nome').value;

    if(nome.length < 3) {
      msg.style.color = 'red';
      msg.textContent = 'Nome inválido!';
      return;
    }

    msg.style.color = 'green';
    msg.textContent = `Matrícula enviada com sucesso! Obrigado, ${nome}.`;

    form.reset();
  });