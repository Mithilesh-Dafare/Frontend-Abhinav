// ============================================
// Solar Savings Calculator
// Calculates potential savings based on monthly bill and location
// ============================================

function calculateSavings() {
    const monthlyBill = parseFloat(document.getElementById('calc-bill').value);
    const location = document.getElementById('calc-location').value;
    
    if (!monthlyBill || monthlyBill <= 0) {
        alert('Please enter a valid monthly electric bill amount.');
        return;
    }
    
    // Solar production factors by location (kWh per kW per month)
    const productionFactors = {
        sunny: 150,    // California, Arizona, Nevada
        moderate: 120, // Texas, Florida, Georgia
        cloudy: 90     // Washington, Oregon, New York
    };
    
    // Average electricity rate ($/kWh)
    const avgRate = 0.13;
    
    // Calculate system size needed (kW)
    const monthlyKwh = monthlyBill / avgRate;
    const productionFactor = productionFactors[location];
    const systemSize = Math.ceil((monthlyKwh / productionFactor) * 10) / 10; // Round to 1 decimal
    
    // Calculate savings (assuming 90% reduction in bill)
    const monthlySavings = monthlyBill * 0.9;
    const annualSavings = monthlySavings * 12;
    const lifetimeSavings = annualSavings * 25;
    
    // Display results
    document.getElementById('systemSize').textContent = systemSize + ' kW';
    document.getElementById('monthlySavings').textContent = '$' + monthlySavings.toFixed(2);
    document.getElementById('annualSavings').textContent = '$' + annualSavings.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    document.getElementById('lifetimeSavings').textContent = '$' + lifetimeSavings.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    
    // Show results section
    const resultsSection = document.getElementById('calculatorResults');
    if (resultsSection) {
        resultsSection.style.display = 'block';
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// Allow Enter key to trigger calculation
document.addEventListener('DOMContentLoaded', () => {
    const calcBill = document.getElementById('calc-bill');
    const calcLocation = document.getElementById('calc-location');
    const calcButton = document.querySelector('.calculator-form .btn-primary');
    
    if (calcBill) {
        calcBill.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                calculateSavings();
            }
        });
    }
    
    if (calcLocation) {
        calcLocation.addEventListener('change', () => {
            if (calcBill && calcBill.value) {
                calculateSavings();
            }
        });
    }
});

