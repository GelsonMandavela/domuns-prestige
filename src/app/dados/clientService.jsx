import { db } from '../components/config/firebase';
import { collection, getDocs } from 'firebase/firestore';

/**
 * Busca todos os clientes da coleção 'Lista_Clientes'
 * Normaliza os campos para minúsculas e converte tipos de dados
 */
export async function clientService() {
  try {
    const querySnapshot = await getDocs(collection(db, 'Lista_Clientes'));
    
    const clientes = querySnapshot.docs.map((doc) => {
      const data = doc.data();
      // Normaliza campos (suporta maiúsculas/minúsculas) e converte tel para string
      return {
        id: doc.id,
        nome: String(data.nome || data.Nome || "").trim(),
        tel: String(data.tel || data.Tel || "").trim(),
        email: String(data.email || data.Email || "").trim(),
        endereco: String(data.endereco || data.Endereço || "").trim()
      };
    });
    
    console.log(`✅ Carregados ${clientes.length} cliente(s) do Firestore`);
    console.table(clientes); // Debug: mostra tabela dos clientes carregados
    return clientes;
  } catch (error) {
    console.error("❌ Erro ao buscar clientes:", error);
    return [];
  }
}
