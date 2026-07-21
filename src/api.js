// Consulta um CEP na API pública ViaCEP.
export async function consultarCep(cep) {
  const cepLimpo = cep.replace(/\D/g, "");

  if (cepLimpo.length !== 8) {
    throw new Error("Informe um CEP válido com 8 números.");
  }

  try {
    const resposta = await fetch(
      `https://viacep.com.br/ws/${cepLimpo}/json/`
    );

    if (!resposta.ok) {
      throw new Error("Não foi possível consultar o CEP.");
    }

    const dados = await resposta.json();

    if (dados.erro) {
      throw new Error("CEP não encontrado. Confira os números informados.");
    }

    return dados;
  } catch (erro) {
    if (erro instanceof TypeError) {
      throw new Error(
        "Não foi possível acessar a internet para consultar o CEP."
      );
    }

    throw erro;
  }
}

// Deixa o CEP no formato 00000-000.
export function formatarCep(valor) {
  const numeros = valor.replace(/\D/g, "").slice(0, 8);

  if (numeros.length > 5) {
    return `${numeros.slice(0, 5)}-${numeros.slice(5)}`;
  }

  return numeros;
}