import axios from "axios";

/**
 * Filtra as transações para manter apenas as do ano anterior.
 *
 * @param {Array<Object>} transactions - Lista de transações recebidas da API.
 * @returns {Array<Object>} Lista de transações do ano anterior.
 */
function getLastYearTransactions(transactions) {
    console.log("Filtering transactions from last year...", "getLastYearTransactions");
    // Obtém o ano anterior
    const lastYear = new Date().getFullYear() - 1;

    // Filtra as transações para manter apenas as do ano anterior.
    return transactions.filter(
        tx => new Date(tx.timeStamp).getFullYear() === lastYear
    );
}

/**
 * Agrupa as transações por funcionário e soma os ganhos do ano anterior.
 *
 * @param {Array<Object>} lastYearTransactions - Transações filtradas do ano anterior.
 * @returns {Object} Objeto no formato {empId: {total: number, transactions: Array}}
 */
function getEarningsByLastYearTransactions(lastYearTransactions) {
    console.log("Calculating earnings by employee...", "getEarningsByLastYearTransactions");
    const earnings = {};

    // Itera pelas transações do ano passado, agrupando-as por ID do funcionário.
    // Para cada transação, adiciona seu valor ao total do funcionário e armazena a transação.
    for (const transaction of lastYearTransactions) {
        const empId = transaction.employee.id;
        earnings[empId] = earnings[empId] || {total: 0, transactions: []};
        earnings[empId].total += transaction.amount;
        earnings[empId].transactions.push(transaction);
    }

    return earnings;
}

/**
 * Encontra o funcionário com maior soma de ganhos no ano anterior.
 *
 * @param {Object} earnings - Objeto contendo ganhos agrupados por funcionário.
 * @returns {{topEmployee: Object}} Funcionário com maior ganho.
 * @throws {Error} Caso não encontre nenhum funcionário válido.
 */
function getTopEmployeeByEarnings(earnings) {
    console.log("Identifying top earner...", "getTopEmployeeByEarnings");
    let topEmployee = null;
    let maxTotal = 0;
    // Itera sobre cada funcionário no objeto de rendimentos para encontrar aquele com o maior rendimento total.
    // Atualiza maxTotal e topEmployee quando um total mais alto é encontrado.
    for (const empId in earnings) {
        if (earnings[empId].total > maxTotal) {
            maxTotal = earnings[empId].total;
            topEmployee = earnings[empId];
        }
    }

    // Gera um erro se nenhum funcionário de destaque for encontrado com transações do ano passado.
    if (!topEmployee) {
        throw new Error("No employee found with transactions last year.");
    }

    console.log("Top earner last year, total:", maxTotal, "getTopEmployeeByEarnings");
    return {topEmployee};
}

/**
 * Filtra as transações dos melhores funcionários para pegar apenas as do tipo "alpha".
 *
 * @param {Object} topEmployee - Funcionário com maior ganho (contendo suas transações).
 * @returns {Array<string>} Lista de transactionIDs do tipo "alpha".
 */
function getTopEmployeeAlphaTransactionIds(topEmployee) {
    console.log("Filtering alpha transactions for top earner...", "getTopEmployeeAlphaTransactionIds");
    // Filtra as transações dos melhores funcionários para incluir apenas aquelas do tipo "alpha"
    // e as mapeia para o seu ID de transação.
    const alphaTransactionIds = topEmployee.transactions
        .filter(tx => tx.type === "alpha")
        .map(tx => tx.transactionID);

    console.log("Alpha transactions:", alphaTransactionIds, "getTopEmployeeAlphaTransactionIds");
    return alphaTransactionIds;
}

/**
 * Faz a requisição GET para buscar os dados da tarefa.
 *
 * @returns {Promise<{id: string, transactions: Array<Object>}>} ID da tarefa e lista de transações.
 */
async function getTransactions() {
    console.log("Fetching task data...", "getTransactions");
    const {data} = await axios.get("https://interview.adpeai.com/api/v2/get-task");
    const {id, transactions} = data;
    console.log("Task ID:", id, "Total transactions:", transactions.length, "getTransactions");

    return {id, transactions};
}

/**
 * Faz a requisição POST para enviar o resultado ao servidor.
 *
 * @param {string} id - ID da tarefa recebido no GET inicial.
 * @param {Array<string>} alphaTransactionIds - Lista de transactionIDs do tipo "alpha".
 * @returns {Promise<void>}
 */
async function submitTask(id, alphaTransactionIds) {
    console.log("Submitting results...", "submitTask");

    // Envia o ID da tarefa e a lista de transactionIDs do tipo "alpha"
    // para o endpoint de submissão via uma requisição POST.
    const response = await axios.post("https://interview.adpeai.com/api/v2/submit-task", {
        id,
        result: alphaTransactionIds
    });

    console.log("Server response:", response.status, response.data, "submitTask");
}


export {
    getLastYearTransactions,
    getEarningsByLastYearTransactions,
    getTopEmployeeByEarnings,
    getTopEmployeeAlphaTransactionIds,
    getTransactions,
    submitTask
};
