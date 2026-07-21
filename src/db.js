import { openDB } from "idb";

const DB_NAME = "levacomigo-db";
const STORE_NAME = "solicitacoes";

// Abre ou cria o banco local do aplicativo.
const dbPromise = openDB(DB_NAME, 1, {
  upgrade(db) {
    if (!db.objectStoreNames.contains(STORE_NAME)) {
      db.createObjectStore(STORE_NAME, {
        keyPath: "id",
        autoIncrement: true
      });
    }
  }
});

// Salva uma solicitação no IndexedDB.
export async function salvarSolicitacao(solicitacao) {
  const db = await dbPromise;
  return db.add(STORE_NAME, solicitacao);
}

// Busca todas as solicitações salvas.
export async function buscarSolicitacoes() {
  const db = await dbPromise;
  return db.getAll(STORE_NAME);
}

// Exclui uma solicitação pelo ID.
export async function excluirSolicitacao(id) {
  const db = await dbPromise;
  return db.delete(STORE_NAME, id);
}