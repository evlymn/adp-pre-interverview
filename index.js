/**
 *  Um aplicativo JavaScript (nodejs) simples
 *  1. Busca uma lista de transações via HTTP GET
 *  2. Filtra as transações apenas do ano anterior
 *  3. Calcula os ganhos totais por funcionário
 *  4. Identifica o funcionário com maior ganho no ano anterior
 *  5. Coleta os transactionIDs do tipo "alpha" desse funcionário
 *  6. Envia os resultados via HTTP POST para validação
 */

import {
    getEarningsByLastYearTransactions,
    getLastYearTransactions,
    getTopEmployeeAlphaTransactionIds,
    getTopEmployeeByEarnings, getTransactions,
    submitTask
} from "./app.js";


/**
 * Função principal que orquestra o fluxo:
 *  1. Busca transações
 *  2. Filtra pelo ano anterior
 *  3. Calcula ganhos
 *  4. Identifica o funcionário que mais se destacou
 *  5. Filtra transações alpha
 *  6. Envia resultado ao servidor
 */
async function main() {
   console.log("Starting application...", "main");
    try {
        const {id, transactions} = await getTransactions();
        const lastYearTransactions = getLastYearTransactions(transactions);
        const earnings = getEarningsByLastYearTransactions(lastYearTransactions);
        const {topEmployee} = getTopEmployeeByEarnings(earnings);
        const alphaTransactionIds = getTopEmployeeAlphaTransactionIds(topEmployee);
        await submitTask(id, alphaTransactionIds);

    } catch (err) {
        console.error("Error:", err.message);
    }
}

// Executa a aplicação
main().finally(() => console.info("Task completed."));
