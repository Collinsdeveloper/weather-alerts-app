export const stateInput = document.getElementById('state-input');
export const fetchBtn = document.getElementById('fetch-btn');
export const alertList = document.getElementById('alert-list');
export const summaryDiv = document.getElementById('summary');
export const errorDiv = document.getElementById('error-message');

export function displayAlerts(state, alerts) {
    summaryDiv.textContent = `Current watches, warnings, and advisories for ${state}: ${alerts.length}`;
    alertList.innerHTML = '';

    alerts.forEach(alert => {
        const li = document.createElement('li');
        li.textContent = alert.properties.headline;
        alertList.appendChild(li);
    });
}

export function showError(message) {
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
}

export function clearError() {
    errorDiv.textContent = '';
    errorDiv.style.display = 'none';
}

export async function fetchWeatherAlerts(state) {
    if (!state) {
        showError('Please enter a state abbreviation.');
        return;
    }

    try {
        const response = await fetch(`https://api.weather.gov/alerts/active?area=${state.toUpperCase()}`);
        if (!response.ok) throw new Error(`Failed to fetch alerts for ${state.toUpperCase()}`);

        const data = await response.json();
        const alerts = data.features || [];

        clearError();
        displayAlerts(state.toUpperCase(), alerts);
        stateInput.value = '';
        return alerts;
    } catch (error) {
        showError(error.message);
        alertList.innerHTML = '';
        summaryDiv.textContent = '';
        return [];
    }
}

// Event listeners
if (typeof window !== 'undefined') {
    fetchBtn.addEventListener('click', () => {
        fetchWeatherAlerts(stateInput.value.trim());
    });

    stateInput.addEventListener('keyup', e => {
        if (e.key === 'Enter') fetchBtn.click();
    });
}