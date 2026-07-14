export default {
  obterCorLinha: (row) => {
    // Linha de segurança para evitar o erro de "row is undefined" no editor do AppSmith
    if (!row) return '#ffffff';

    // 1. Regra de Valor Estimado > 50.000 [cite: 101]
    const valorEstimado = Number(row.valor_estimado || 0);
    if (valorEstimado > 50000) {
      return '#d4edda'; // Verde claro para lead valioso
    }

    // 2. Regra de "Novo" há mais de 3 dias [cite: 101]
    if (row.status === 'Novo' && row.created_at) {
      const dataCriacao = new Date(row.created_at);
      const dataAtual = new Date();
      const diferencaTempo = Math.abs(dataAtual - dataCriacao);
      const diferencaDias = Math.ceil(diferencaTempo / (1000 * 60 * 60 * 24));

      if (diferencaDias > 3) {
        return '#f8d7da'; // Vermelho claro para lead "esquecido"
      }
    }

    return '#ffffff'; // Cor branca padrão para o restante
  }
}