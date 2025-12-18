// API Configuration
const API_URL = 'http://127.0.0.1:8000/predict';
const API_SIMPLE_URL = 'http://127.0.0.1:8000/predict-simple';

// Form elements
const form = document.getElementById('predictionForm');
const simpleForm = document.getElementById('simplePredictionForm');
const resultDiv = document.getElementById('result');
const errorDiv = document.getElementById('error');
const modelBtns = document.querySelectorAll('.model-btn');
const modelForms = document.querySelectorAll('.model-form');

// Model switching
modelBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const model = btn.dataset.model;
        
        // Update active button
        modelBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Show corresponding form
        modelForms.forEach(f => f.classList.remove('active'));
        if (model === 'full') {
            form.classList.add('active');
        } else {
            simpleForm.classList.add('active');
        }
        
        // Hide previous results
        resultDiv.style.display = 'none';
        errorDiv.style.display = 'none';
    });
});

// Format number as currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'decimal',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(amount);
}

// Convert state to State_01 and State_02 encoding
function encodeState(state) {
    const stateMapping = {
        'california': { State_01: 0, State_02: 0 },  // Reference category
        'florida': { State_01: 0, State_02: 1 },
        'newyork': { State_01: 1, State_02: 0 }
    };
    return stateMapping[state] || stateMapping['california'];
}

// Get state name
function getStateName(state) {
    const names = {
        'california': 'California',
        'florida': 'Florida',
        'newyork': 'New York'
    };
    return names[state] || state;
}

// Handle form submission
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const btnText = form.querySelector('.btn-text');
    const btnLoader = form.querySelector('.btn-loader');
    
    // Hide previous results/errors
    resultDiv.style.display = 'none';
    errorDiv.style.display = 'none';
    
    // Show loading state
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline';
    form.querySelector('button').disabled = true;
    
    // Get form values
    const rnd = parseFloat(document.getElementById('rnd').value);
    const admin = parseFloat(document.getElementById('admin').value);
    const marketing = parseFloat(document.getElementById('marketing').value);
    const state = document.getElementById('state').value;
    
    // Encode state
    const stateEncoding = encodeState(state);
    
    // Prepare request payload
    const payload = {
        RnD_Spend: rnd,
        Administration: admin,
        Marketing_Spend: marketing,
        State_01: stateEncoding.State_01,
        State_02: stateEncoding.State_02
    };
    
    try {
        // Make API request
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload)
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Display result
        document.getElementById('profitValue').textContent = formatCurrency(data.profit);
        document.getElementById('resultRnd').textContent = '$' + formatCurrency(rnd);
        document.getElementById('resultAdmin').textContent = '$' + formatCurrency(admin);
        document.getElementById('resultMarketing').textContent = '$' + formatCurrency(marketing);
        document.getElementById('resultState').textContent = getStateName(state);
        
        // Update model badge
        document.getElementById('modelBadge').textContent = 'Full Model';
        document.getElementById('modelBadge').style.background = '#667eea';
        
        resultDiv.style.display = 'block';
        
    } catch (error) {
        // Display error
        document.getElementById('errorMessage').textContent = error.message;
        errorDiv.style.display = 'block';
        console.error('Error:', error);
    } finally {
        // Reset button state
        btnText.style.display = 'inline';
        btnLoader.style.display = 'none';
        form.querySelector('button').disabled = false;
    }
});

// Handle simple form submission
simpleForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const btnText = simpleForm.querySelector('.btn-text');
    const btnLoader = simpleForm.querySelector('.btn-loader');
    
    // Hide previous results/errors
    resultDiv.style.display = 'none';
    errorDiv.style.display = 'none';
    
    // Show loading state
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline';
    simpleForm.querySelector('button').disabled = true;
    
    // Get form values
    const rnd = parseFloat(document.getElementById('rndSimple').value);
    
    // Prepare request payload
    const payload = {
        RnD_Spend: rnd
    };
    
    try {
        // Make API request
        const response = await fetch(API_SIMPLE_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload)
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Display result
        document.getElementById('profitValue').textContent = formatCurrency(data.profit);
        document.getElementById('resultRnd').textContent = '$' + formatCurrency(rnd);
        document.getElementById('resultAdmin').textContent = 'N/A';
        document.getElementById('resultMarketing').textContent = 'N/A';
        document.getElementById('resultState').textContent = 'N/A';
        
        // Update model badge
        document.getElementById('modelBadge').textContent = 'Simple Model';
        document.getElementById('modelBadge').style.background = '#11998e';
        
        resultDiv.style.display = 'block';
        
    } catch (error) {
        // Display error
        document.getElementById('errorMessage').textContent = error.message;
        errorDiv.style.display = 'block';
        console.error('Error:', error);
    } finally {
        // Reset button state
        btnText.style.display = 'inline';
        btnLoader.style.display = 'none';
        simpleForm.querySelector('button').disabled = false;
    }
});

// Add input formatting for currency fields
const currencyInputs = ['rnd', 'admin', 'marketing', 'rndSimple'];
currencyInputs.forEach(id => {
    const input = document.getElementById(id);
    if (input) {
        input.addEventListener('blur', function() {
            if (this.value) {
                this.value = Math.round(parseFloat(this.value));
            }
        });
    }
});
