// Apenas alguns exemplos de testes unitários para as funções principais do aplicativo.
// Em um cenário real, mais testes seriam necessários para cobrir
// todos os casos de borda e garantir a robustez do código.

import {
  getLastYearTransactions,
  getEarningsByLastYearTransactions,
  getTopEmployeeByEarnings,
  getTopEmployeeAlphaTransactionIds
} from "../app.js";

describe("Transaction processing", () => {
  test("filtra apenas transações do ano anterior", () => {
    const transactions = [
      { timeStamp: "2023-05-10T12:00:00Z" },
      { timeStamp: "2024-05-10T12:00:00Z" }
    ];
    const result = getLastYearTransactions(transactions);
    expect(result).toHaveLength(1);
  });

  test("calcula ganhos por funcionário", () => {
    const txs = [
      { employee: { id: 1 }, amount: 100 },
      { employee: { id: 1 }, amount: 50 },
      { employee: { id: 2 }, amount: 200 }
    ];
    const earnings = getEarningsByLastYearTransactions(txs);
    expect(earnings[1].total).toBe(150);
    expect(earnings[2].total).toBe(200);
  });

  test("identifica funcionário com maior ganho", () => {
    const earnings = {
      1: { total: 100, transactions: [] },
      2: { total: 200, transactions: [] }
    };
    const { topEmployee } = getTopEmployeeByEarnings(earnings);
    expect(topEmployee.total).toBe(200);
  });

  test("filtra transações alpha", () => {
    const topEmployee = {
      transactions: [
        { transactionID: "tx1", type: "alpha" },
        { transactionID: "tx2", type: "beta" }
      ]
    };
    const alphaIds = getTopEmployeeAlphaTransactionIds(topEmployee);
    expect(alphaIds).toEqual(["tx1"]);
  });
});

