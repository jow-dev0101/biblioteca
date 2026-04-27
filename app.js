const apiUrl = "http://192.168.56.20:3000/livros";

const form = document.getElementById("livroForm");
const listaLivros = document.getElementById("listaLivros");
const mensagem = document.getElementById("mensagem");

async function carregarLivros() {
  try {
    const resposta = await fetch(apiUrl);
    const livros = await resposta.json();

    listaLivros.innerHTML = "";

    if (!livros.length) {
      listaLivros.innerHTML = `
        <tr>
          <td colspan="8">Nenhum livro cadastrado.</td>
        </tr>
      `;
      return;
    }

    livros.forEach((livro) => {
      const linha = document.createElement("tr");

      linha.innerHTML = `
        <td>${livro.id}</td>
        <td>${livro.autor}</td>
        <td>${livro.titulo}</td>
        <td>${livro.ano}</td>
        <td>${livro.editora}</td>
        <td>${livro.localizacao}</td>
        <td>${livro.edicao}</td>
        <td>
          <button class="edit-btn" onclick='editarLivro(${JSON.stringify(livro)})'>Editar</button>
          <button class="delete-btn" onclick="deletarLivro(${livro.id})">Excluir</button>
        </td>
      `;

      listaLivros.appendChild(linha);
    });
  } catch (erro) {
    mostrarMensagem("Erro ao carregar livros.", false);
    console.error(erro);
  }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = document.getElementById("livroId").value;

  const livro = {
    autor: document.getElementById("autor").value,
    titulo: document.getElementById("titulo").value,
    ano: document.getElementById("ano").value,
    editora: document.getElementById("editora").value,
    localizacao: document.getElementById("localizacao").value,
    edicao: document.getElementById("edicao").value
  };

  try {
    if (id) {
      await fetch(`${apiUrl}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(livro)
      });

      mostrarMensagem("Livro atualizado com sucesso.", true);
    } else {
      await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(livro)
      });

      mostrarMensagem("Livro cadastrado com sucesso.", true);
    }

    limparFormulario();
    carregarLivros();
  } catch (erro) {
    mostrarMensagem("Erro ao salvar livro.", false);
    console.error(erro);
  }
});

function editarLivro(livro) {
  document.getElementById("livroId").value = livro.id;
  document.getElementById("autor").value = livro.autor;
  document.getElementById("titulo").value = livro.titulo;
  document.getElementById("ano").value = livro.ano;
  document.getElementById("editora").value = livro.editora;
  document.getElementById("localizacao").value = livro.localizacao;
  document.getElementById("edicao").value = livro.edicao;

  mostrarMensagem("Modo de edição ativado.", true);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function deletarLivro(id) {
  const confirmar = confirm("Deseja realmente excluir este livro?");
  if (!confirmar) return;

  try {
    await fetch(`${apiUrl}/${id}`, {
      method: "DELETE"
    });

    mostrarMensagem("Livro excluído com sucesso.", true);
    carregarLivros();
  } catch (erro) {
    mostrarMensagem("Erro ao excluir livro.", false);
    console.error(erro);
  }
}

function limparFormulario() {
  form.reset();
  document.getElementById("livroId").value = "";
}

function mostrarMensagem(texto, sucesso) {
  mensagem.textContent = texto;
  mensagem.style.color = sucesso ? "green" : "red";
}

carregarLivros();