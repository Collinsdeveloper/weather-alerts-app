import { expect } from 'chai';
import { JSDOM } from 'jsdom';
import { displayAlerts, showError, clearError } from '../script.js';

describe('Weather Alerts DOM Functions', () => {
    let document;

    beforeEach(() => {
        const dom = new JSDOM(`
            <div id="summary"></div>
            <ul id="alert-list"></ul>
            <div id="error-message"></div>
        `);
        document = dom.window.document;
        global.document = document;
    });

    it('displayAlerts populates alert list', () => {
        const alerts = [
            { properties: { headline: 'Flood Warning' } },
            { properties: { headline: 'Tornado Watch' } }
        ];

        displayAlerts('NY', alerts);

        const lis = document.querySelectorAll('li');
        expect(lis.length).to.equal(2);
        expect(lis[0].textContent).to.equal('Flood Warning');
        expect(lis[1].textContent).to.equal('Tornado Watch');
    });

    it('showError displays error message', () => {
        showError('Test Error');
        const errorDiv = document.getElementById('error-message');
        expect(errorDiv.textContent).to.equal('Test Error');
        expect(errorDiv.style.display).to.equal('block');
    });

    it('clearError clears error message', () => {
        showError('Test Error');
        clearError();
        const errorDiv = document.getElementById('error-message');
        expect(errorDiv.textContent).to.equal('');
        expect(errorDiv.style.display).to.equal('none');
    });
});