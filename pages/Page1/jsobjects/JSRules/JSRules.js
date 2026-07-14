export default {
  obterCorLinha: (currentRow) => {
    // 1. Regra de Valor: acima de R$ 50.000,00
    const valorAlto = Number(currentRow.valor_estimado) > 50000;
    
    // 2. Regra de Status "Novo" há mais de 3 dias
    let leadAntigo = false;
    if (currentRow.status === "Novo" && currentRow.data_criacao) {
      const dataCriacao = new Date(currentRow.data_criacao);
      const dataAtual = new Date("2026-07-14T00:00:00"); // Baseado na data dos seus registros (Julho/2026)
      
      const diferencaTempo = dataAtual.getTime() - dataCriacao.getTime();
      const diferencaDias = Math.floor(diferencaTempo / (1000 * 60 * 60 * 24));
      
      if (diferencaDias >= 3) {
        leadAntigo = true;
      }
    }

    // Retorna as cores de destaque
    if (valorAlto) {
      return "#d1e7dd"; // Verde suave para lead "Quente"
    }
    if (leadAntigo) {
      return "#f8d7da"; // Vermelho suave para "Novo" atrasado
    }
    
    return "#ffffff"; // Branco padrão
  }
}