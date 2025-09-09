function netSalaryCalculator(basicSalary, benefits) {
  const grossSalary = basicSalary + benefits;
  console.log("Gross Salary: Ksh", grossSalary);

  /* gross Salary being the total income before deductions */

  let payee;
  if (grossSalary <= 24000) {
    payee = grossSalary * 0.1;
  } else if (grossSalary <= 32333) {
    payee = grossSalary * 0.25;
  } else if (grossSalary <= 500000) {
    payee = grossSalary * 0.3;
  } else if (grossSalary <= 800000) {
    payee = grossSalary * 0.325;
  } else {
    payee = grossSalary * 0.35;
  }
  console.log("PAYE (Tax): Ksh", payee);

  const shifDeduction = Math.max(grossSalary * 0.0275, 300);
  console.log("SHIF Deduction: Ksh", shifDeduction);
  /* SHIF is 2.75% gross salary */
  /* Math.max() ensures the deduction is never less than Ksh 300*/

  const nssfDeduction = Math.min(grossSalary * 0.06, 1080);
  console.log("NSSF Deduction: Ksh", nssfDeduction);
  /* 0.06 calculates 6% of your income. */
  /* Math.min() ensures the deduction never exceeds Ksh 1,080.*/

  const netSalary = grossSalary - (payee + shifDeduction + nssfDeduction);
  console.log("Net Salary: Ksh", netSalary);

  return {
    grossSalary: grossSalary.toFixed(2),
    shifDeduction: shifDeduction.toFixed(2),
    nssfDeduction: nssfDeduction.toFixed(2),
    payee: payee.toFixed(2),
    netSalary: netSalary.toFixed(2),
  };
  /* .toFixed() formats the amount to 2 decimal places */
}
