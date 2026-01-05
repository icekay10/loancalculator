'use client';
import { useState, useEffect, useMemo } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement,} from 'chart.js';
import { Bar, Pie } from 'react-chartjs-2';
import styles from './CalculatorPage.module.css';
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

export default function Calculator() {
  const [loanAmount, setLoanAmount] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [loanTerm, setLoanTerm] = useState('');
  const [results, setResults] = useState(null);
  const [amortizationSchedule, setAmortizationSchedule] = useState([]);
  const [error, setError] = useState('');

  // Format large numbers with commas
  const formatNumber = (num) => {
    if (isNaN(num)) return '0';
    return new Intl.NumberFormat('en-US', {
      maximumFractionDigits: 2,
      notation: num >= 1e9 ? 'compact' : 'standard'
    }).format(num);
  };

  // Validate and parse inputs
  const parseInput = (value, min = 0, max = Infinity) => {
    const num = parseFloat(value);
    if (isNaN(num) || num < min || num > max) return null;
    return num;
  };

  const calculateLoan = (e) => {
    e.preventDefault();
    setError('');
    
    const principal = parseInput(loanAmount, 0, 1e15);
    const annualRate = parseInput(interestRate, 0, 1000);
    const term = parseInput(loanTerm, 0.083, 500); // Min 1 month, max 500 years

    if (principal === null) {
      setError('Please enter a valid loan amount (0 - 1 quadrillion)');
      return;
    }
    if (annualRate === null) {
      setError('Please enter a valid interest rate (0% - 1000%)');
      return;
    }
    if (term === null) {
      setError('Please enter a valid loan term (1 month - 500 years)');
      return;
    }

    const monthlyRate = annualRate / 100 / 12;
    const payments = term * 12;
    
    // Handle edge cases
    if (monthlyRate === 0) {
      const monthlyPayment = principal / payments;
      const totalPayment = principal;
      const totalInterest = 0;
      
      setResults({
        monthlyPayment: formatNumber(monthlyPayment),
        totalPayment: formatNumber(totalPayment),
        totalInterest: formatNumber(totalInterest),
        principal: formatNumber(principal),
        interestRate: annualRate,
        loanTerm: term
      });
      
      // Generate amortization schedule for 0% interest
      const schedule = [];
      let balance = principal;
      for (let i = 1; i <= payments; i++) {
        const principalPayment = monthlyPayment;
        balance = Math.max(0, balance - principalPayment);
        schedule.push({
          paymentNumber: i,
          payment: monthlyPayment,
          principal: principalPayment,
          interest: 0,
          balance
        });
      }
      setAmortizationSchedule(schedule);
      return;
    }

    // Standard loan calculation
    const monthlyPayment = 
      (principal * monthlyRate * Math.pow(1 + monthlyRate, payments)) / 
      (Math.pow(1 + monthlyRate, payments) - 1);
    
    const totalPayment = monthlyPayment * payments;
    const totalInterest = totalPayment - principal;

    setResults({
      monthlyPayment: formatNumber(monthlyPayment),
      totalPayment: formatNumber(totalPayment),
      totalInterest: formatNumber(totalInterest),
      principal: formatNumber(principal),
      interestRate: annualRate,
      loanTerm: term
    });

    // Generate amortization schedule
    const schedule = [];
    let balance = principal;
    for (let i = 1; i <= payments && balance > 0.01; i++) {
      const interestPayment = balance * monthlyRate;
      const principalPayment = monthlyPayment - interestPayment;
      balance = Math.max(0, balance - principalPayment);
      
      schedule.push({
        paymentNumber: i,
        payment: monthlyPayment,
        principal: principalPayment,
        interest: interestPayment,
        balance
      });
    }
    setAmortizationSchedule(schedule);
  };

  // Chart data preparation
  const chartData = useMemo(() => {
    if (!results || !amortizationSchedule.length) return null;
    
    const lastPayment = amortizationSchedule[amortizationSchedule.length - 1];
    const principal = parseFloat(results.principal.replace(/,/g, ''));
    const totalInterest = parseFloat(results.totalInterest.replace(/,/g, ''));
    
    return {
      bar: {
        labels: ['Principal', 'Total Interest'],
        datasets: [
          {
            label: 'Loan Breakdown',
            data: [principal, totalInterest],
            backgroundColor: [
              'rgba(54, 162, 235, 0.7)',
              'rgba(255, 99, 132, 0.7)'
            ],
            borderColor: [
              'rgba(54, 162, 235, 1)',
              'rgba(255, 99, 132, 1)'
            ],
            borderWidth: 1,
          },
        ],
      },
      pie: {
        labels: ['Principal', 'Interest'],
        datasets: [
          {
            data: [principal, totalInterest],
            backgroundColor: [
              'rgba(54, 162, 235, 0.7)',
              'rgba(255, 99, 132, 0.7)'
            ],
            borderColor: [
              'rgba(54, 162, 235, 1)',
              'rgba(255, 99, 132, 1)'
            ],
            borderWidth: 1,
          },
        ],
      },
      paymentDistribution: {
        labels: amortizationSchedule.slice(0, 12).map(p => `#${p.paymentNumber}`),
        datasets: [
          {
            label: 'Principal',
            data: amortizationSchedule.slice(0, 12).map(p => p.principal),
            backgroundColor: 'rgba(54, 162, 235, 0.7)',
          },
          {
            label: 'Interest',
            data: amortizationSchedule.slice(0, 12).map(p => p.interest),
            backgroundColor: 'rgba(255, 99, 132, 0.7)',
          },
        ],
      }
    };
  }, [results, amortizationSchedule]);

  return (
    <div className={styles.container}>
      <div className={styles.calculatorCard}>
        <h1 className={styles.title}>Professional Loan Calculator</h1>
        <p className={styles.description}>
          Calculate any loan scenario - from small personal loans to billion-dollar mortgages. 
          Includes amortization schedule and detailed visualizations.
        </p>
        
        <form onSubmit={calculateLoan} className={styles.form}>
          <div className={styles.inputGroup}>
            <label htmlFor="loanAmount" className={styles.inputGroupLabel}>
              Loan Amount ($)
            </label>
            <input
              type="text"
              id="loanAmount"
              value={loanAmount}
              onChange={(e) => {
                const value = e.target.value.replace(/[^0-9.]/g, '');
                setLoanAmount(value);
              }}
              placeholder="e.g., 500000"
              required
            />
          </div>
          
          <div className={styles.inputGroup}>
            <label htmlFor="interestRate" className={styles.inputGroupLabel}>
              Annual Interest Rate (%)
            </label>
            <input
              type="text"
              id="interestRate"
              value={interestRate}
              onChange={(e) => {
                const value = e.target.value.replace(/[^0-9.]/g, '');
                setInterestRate(value);
              }}
              placeholder="e.g., 4.5"
              required
            />
          </div>
          
          <div className={styles.inputGroup}>
            <label htmlFor="loanTerm" className={styles.inputGroupLabel}>
              Loan Term (Years)
            </label>
            <input
              type="text"
              id="loanTerm"
              value={loanTerm}
              onChange={(e) => {
                const value = e.target.value.replace(/[^0-9.]/g, '');
                setLoanTerm(value);
              }}
              placeholder="e.g., 30"
              required
            />
          </div>
          
          {error && <div className={styles.error}>{error}</div>}
          
          <button type="submit" className={styles.calculateButton}>
            Calculate Loan
          </button>
        </form>

        {results && (
          <>
            <div className={styles.results}>
              <h2 className={styles.resultsTitle}>Loan Summary</h2>
              <div className={styles.resultsGrid}>
                <div className={styles.resultItem}>
                  <span className={styles.resultItemLabel}>Monthly Payment:</span>
                  <span className={styles.resultItemValue}>${results.monthlyPayment}</span>
                </div>
                <div className={styles.resultItem}>
                  <span className={styles.resultItemLabel}>Total Payment:</span>
                  <span className={styles.resultItemValue}>${results.totalPayment}</span>
                </div>
                <div className={styles.resultItem}>
                  <span className={styles.resultItemLabel}>Total Interest:</span>
                  <span className={styles.resultItemValue}>${results.totalInterest}</span>
                </div>
                <div className={styles.resultItem}>
                  <span className={styles.resultItemLabel}>Loan Amount:</span>
                  <span className={styles.resultItemValue}>${results.principal}</span>
                </div>
                <div className={styles.resultItem}>
                  <span className={styles.resultItemLabel}>Interest Rate:</span>
                  <span className={styles.resultItemValue}>{results.interestRate}%</span>
                </div>
                <div className={styles.resultItem}>
                  <span className={styles.resultItemLabel}>Loan Term:</span>
                  <span className={styles.resultItemValue}>{results.loanTerm} years</span>
                </div>
              </div>
            </div>

            <div className={styles.charts}>
              <div className={styles.chartContainer}>
                <h3 className={styles.chartTitle}>Loan Breakdown</h3>
                <div className={styles.chartWrapper}>
                  <Bar 
                    data={chartData?.bar} 
                    options={{
                      responsive: true,
                      plugins: {
                        legend: { position: 'top' },
                        title: { display: false }
                      },
                      scales: {
                        y: {
                          ticks: {
                            callback: (value) => `$${formatNumber(value)}`
                          }
                        }
                      }
                    }} 
                  />
                </div>
              </div>

              <div className={styles.chartContainer}>
                <h3 className={styles.chartTitle}>Payment Composition</h3>
                <div className={styles.chartWrapper}>
                  <Pie 
                    data={chartData?.pie} 
                    options={{
                      responsive: true,
                      plugins: {
                        legend: { position: 'top' },
                        tooltip: {
                          callbacks: {
                            label: (context) => {
                              const label = context.label || '';
                              const value = context.parsed;
                              const total = context.dataset.data.reduce((a, b) => a + b, 0);
                              const percentage = Math.round((value / total) * 100);
                              return `${label}: ${percentage}% ($${formatNumber(value)})`;
                            }
                          }
                        }
                      }
                    }} 
                  />
                </div>
              </div>

              {amortizationSchedule.length > 0 && (
                <div className={styles.chartContainer}>
                  <h3 className={styles.chartTitle}>First Year Payment Breakdown</h3>
                  <div className={styles.chartWrapper}>
                    <Bar 
                      data={chartData?.paymentDistribution} 
                      options={{
                        responsive: true,
                        plugins: {
                          legend: { position: 'top' },
                          title: { display: false }
                        },
                        scales: {
                          x: { stacked: true },
                          y: { stacked: true, ticks: { callback: (value) => `$${formatNumber(value)}` } }
                        }
                      }} 
                    />
                  </div>
                </div>
              )}
            </div>

            <div className={styles.amortizationSection}>
              <h3 className={styles.amortizationTitle}>Amortization Schedule (First 12 Payments)</h3>
              <div className={styles.tableContainer}>
                <table className={styles.amortizationTable}>
                  <thead>
                    <tr>
                      <th className={styles.amortizationTableHeader}>Payment #</th>
                      <th className={styles.amortizationTableHeader}>Payment</th>
                      <th className={styles.amortizationTableHeader}>Principal</th>
                      <th className={styles.amortizationTableHeader}>Interest</th>
                      <th className={styles.amortizationTableHeader}>Balance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {amortizationSchedule.slice(0, 12).map((payment) => (
                      <tr key={payment.paymentNumber} className={styles.amortizationTableRow}>
                        <td className={styles.amortizationTableData}>{payment.paymentNumber}</td>
                        <td className={styles.amortizationTableData}>${formatNumber(payment.payment)}</td>
                        <td className={styles.amortizationTableData}>${formatNumber(payment.principal)}</td>
                        <td className={styles.amortizationTableData}>${formatNumber(payment.interest)}</td>
                        <td className={styles.amortizationTableData}>${formatNumber(payment.balance)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {amortizationSchedule.length > 12 && (
                <p className={styles.fullScheduleNote}>
                  Showing first 12 of {amortizationSchedule.length} payments. 
                  Full schedule available for download in professional version.
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}