// Contract Management System for SAGMA x eduSYMS Digital Service Agreement
// Handles e-signatures, sharing, PDF generation, and contract lifecycle

class ContractManager {
    constructor() {
        this.signatures = {
            sagma: null,
            edusyms: null
        };
        this.signaturePads = {};
        this.currentParty = null;
        this.contractData = {
            id: 'SAGMA-EDUSYMS-2024-001',
            date: new Date().toLocaleDateString('en-ZA'),
            version: '1.0',
            status: 'draft'
        };
        this.auditTrail = [];
        this.init();
    }

    init() {
        this.initializeSignaturePads();
        this.updateContractInfo();
        this.loadSavedSignatures();
        this.setupEventListeners();
        this.checkAuthentication();
    }

    initializeSignaturePads() {
        // Initialize SAGMA signature pad
        const sagmaCanvas = document.getElementById('sagma-canvas');
        if (sagmaCanvas) {
            this.signaturePads.sagma = new SignaturePad(sagmaCanvas, {
                backgroundColor: 'rgb(255, 255, 255)',
                penColor: 'rgb(0, 0, 0)',
                minWidth: 0.5,
                maxWidth: 2.5
            });
        }

        // Initialize eduSYMS signature pad
        const edusymsCanvas = document.getElementById('edusyms-canvas');
        if (edusymsCanvas) {
            this.signaturePads.edusyms = new SignaturePad(edusymsCanvas, {
                backgroundColor: 'rgb(255, 255, 255)',
                penColor: 'rgb(0, 0, 0)',
                minWidth: 0.5,
                maxWidth: 2.5
            });
        }
    }

    updateContractInfo() {
        document.getElementById('contract-id').textContent = this.contractData.id;
        document.getElementById('contract-date').textContent = this.contractData.date;
        document.getElementById('print-date').textContent = new Date().toLocaleString('en-ZA');
    }

    setupEventListeners() {
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey || e.metaKey) {
                switch(e.key) {
                    case 's':
                        e.preventDefault();
                        this.shareContract();
                        break;
                    case 'p':
                        e.preventDefault();
                        window.print();
                        break;
                    case 'd':
                        e.preventDefault();
                        this.downloadPDF();
                        break;
                }
            }
        });

        // Close modals on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                document.querySelectorAll('.modal-overlay.active').forEach(modal => {
                    modal.classList.remove('active');
                });
            }
        });

        // Close modals on overlay click
        document.querySelectorAll('.modal-overlay').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('active');
                }
            });
        });

        // Print optimization
        window.addEventListener('beforeprint', () => {
            document.body.classList.add('printing');
        });

        window.addEventListener('afterprint', () => {
            document.body.classList.remove('printing');
        });
    }

    checkAuthentication() {
        // Check if user is authenticated via OTP system
        try {
            const session = JSON.parse(sessionStorage.getItem('sagma_otp_verified') || '{}');
            if (!session.verified) {
                // Redirect to main site for authentication
                window.location.href = '/?_print=s3cur3';
                return;
            }
            this.userPhone = session.phone;
        } catch (error) {
            console.error('Authentication check failed:', error);
        }
    }

    loadSavedSignatures() {
        // Load saved signatures from localStorage
        const saved = localStorage.getItem('contract-signatures');
        if (saved) {
            try {
                const signatures = JSON.parse(saved);
                this.signatures = signatures;
                this.updateSignatureDisplay();
                this.updateContractStatus();
            } catch (error) {
                console.error('Failed to load saved signatures:', error);
            }
        }
    }

    saveSignatures() {
        localStorage.setItem('contract-signatures', JSON.stringify(this.signatures));
        this.addToAuditTrail('signatures_saved', { signatures: Object.keys(this.signatures) });
    }

    updateSignatureDisplay() {
        // Update signature fields display based on saved signatures
        Object.keys(this.signatures).forEach(party => {
            if (this.signatures[party]) {
                const field = document.getElementById(`${party}-signature-field`);
                const nameEl = document.getElementById(`${party}-signer-name`);
                const titleEl = document.getElementById(`${party}-signer-title`);
                const dateEl = document.getElementById(`${party}-signature-date`);
                
                if (field) field.classList.add('signed');
                if (nameEl) nameEl.textContent = this.signatures[party].name;
                if (titleEl) titleEl.textContent = this.signatures[party].title;
                if (dateEl) dateEl.textContent = this.signatures[party].date;

                // Restore signature image
                if (this.signaturePads[party] && this.signatures[party].signature) {
                    this.signaturePads[party].fromDataURL(this.signatures[party].signature);
                }
            }
        });
    }

    updateContractStatus() {
        const sagmaSigned = !!this.signatures.sagma;
        const edusymsSigned = !!this.signatures.edusyms;
        
        if (sagmaSigned && edusymsSigned) {
            this.contractData.status = 'executed';
        } else if (sagmaSigned || edusymsSigned) {
            this.contractData.status = 'partially_signed';
        } else {
            this.contractData.status = 'draft';
        }

        this.addToAuditTrail('status_updated', { status: this.contractData.status });
    }

    async signContract(party) {
        this.currentParty = party;
        this.showModal('signer-modal');
    }

    confirmSigner() {
        const name = document.getElementById('signer-name').value.trim();
        const title = document.getElementById('signer-title').value.trim();

        if (!name || !title) {
            this.showStatus('Please enter both name and title', 'error');
            return;
        }

        const signatureData = this.signaturePads[this.currentParty].toDataURL();
        if (!signatureData || this.signaturePads[this.currentParty].isEmpty()) {
            this.showStatus('Please provide a signature', 'error');
            return;
        }

        // Create signature record
        const signatureRecord = {
            name: name,
            title: title,
            date: new Date().toLocaleDateString('en-ZA'),
            time: new Date().toLocaleTimeString('en-ZA'),
            signature: signatureData,
            ipAddress: this.getClientIP(),
            userAgent: navigator.userAgent,
            contractId: this.contractData.id,
            party: this.currentParty
        };

        // Save signature data
        this.signatures[this.currentParty] = signatureRecord;
        this.saveSignatures();
        this.updateSignatureDisplay();
        this.updateContractStatus();

        // Close modal
        this.closeModal('signer-modal');

        // Show success message
        this.showStatus(`${party.toUpperCase()} contract signed successfully!`, 'success');

        // Add to audit trail
        this.addToAuditTrail('signature_added', {
            party: this.currentParty,
            signer: name,
            timestamp: new Date().toISOString()
        });

        // Clear form
        document.getElementById('signer-name').value = '';
        document.getElementById('signer-title').value = '';

        // Check if contract is fully signed
        if (this.isContractFullySigned()) {
            this.handleFullySignedContract();
        }
    }

    clearSignature(party) {
        if (!confirm('Are you sure you want to clear this signature?')) {
            return;
        }

        this.signaturePads[party].clear();
        
        // Remove saved signature
        if (this.signatures[party]) {
            const previousSigner = this.signatures[party].name;
            delete this.signatures[party];
            this.saveSignatures();
            this.updateSignatureDisplay();
            this.updateContractStatus();

            this.showStatus('Signature cleared', 'success');

            // Add to audit trail
            this.addToAuditTrail('signature_cleared', {
                party: party,
                previousSigner: previousSigner,
                timestamp: new Date().toISOString()
            });
        }
    }

    async shareContract() {
        this.showModal('share-modal');
    }

    async sendViaEmail() {
        const email = document.getElementById('share-email').value.trim();
        const message = document.getElementById('share-message').value.trim();

        if (!email) {
            this.showStatus('Please enter recipient email', 'error');
            return;
        }

        if (!this.validateEmail(email)) {
            this.showStatus('Please enter a valid email address', 'error');
            return;
        }

        try {
            this.showStatus('Sending email...', 'success');
            
            // Generate contract PDF
            const pdfBlob = await this.generateContractPDF();
            
            // Send email via API
            const result = await this.sendEmailAPI(email, message, pdfBlob);
            
            this.closeModal('share-modal');
            this.showStatus('Contract sent via email successfully!', 'success');
            
            // Add to audit trail
            this.addToAuditTrail('email_sent', {
                recipient: email,
                timestamp: new Date().toISOString()
            });
            
            // Clear form
            document.getElementById('share-email').value = '';
            document.getElementById('share-message').value = '';
            
        } catch (error) {
            console.error('Email sending failed:', error);
            this.showStatus('Failed to send email: ' + error.message, 'error');
        }
    }

    async sendViaWhatsApp() {
        const whatsapp = document.getElementById('share-whatsapp').value.trim();
        const message = document.getElementById('share-message').value.trim();

        if (!whatsapp) {
            this.showStatus('Please enter WhatsApp number', 'error');
            return;
        }

        if (!this.validatePhoneNumber(whatsapp)) {
            this.showStatus('Please enter a valid WhatsApp number', 'error');
            return;
        }

        try {
            this.showStatus('Sending WhatsApp message...', 'success');
            
            // Generate contract PDF
            const pdfBlob = await this.generateContractPDF();
            
            // Send WhatsApp via API
            const result = await this.sendWhatsAppAPI(whatsapp, message, pdfBlob);
            
            this.closeModal('share-modal');
            this.showStatus('Contract sent via WhatsApp successfully!', 'success');
            
            // Add to audit trail
            this.addToAuditTrail('whatsapp_sent', {
                recipient: whatsapp,
                timestamp: new Date().toISOString()
            });
            
            // Clear form
            document.getElementById('share-whatsapp').value = '';
            document.getElementById('share-message').value = '';
            
        } catch (error) {
            console.error('WhatsApp sending failed:', error);
            this.showStatus('Failed to send WhatsApp: ' + error.message, 'error');
        }
    }

    async downloadPDF() {
        try {
            this.showStatus('Generating PDF...', 'success');
            
            const pdfBlob = await this.generateContractPDF();
            const url = URL.createObjectURL(pdfBlob);
            
            const a = document.createElement('a');
            a.href = url;
            a.download = `SAGMA-EDUSYMS-Contract-${this.contractData.id}.pdf`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
            this.showStatus('PDF downloaded successfully!', 'success');
            
            // Add to audit trail
            this.addToAuditTrail('pdf_downloaded', {
                timestamp: new Date().toISOString()
            });
            
        } catch (error) {
            console.error('PDF generation failed:', error);
            this.showStatus('Failed to generate PDF: ' + error.message, 'error');
        }
    }

    async generateContractPDF() {
        try {
            this.showStatus('Generating PDF...', 'success');
            
            // Hide action buttons and modals temporarily
            const actionButtons = document.querySelector('.action-buttons');
            const modals = document.querySelectorAll('.modal-overlay');
            const statusIndicator = document.getElementById('status-indicator');
            
            if (actionButtons) actionButtons.style.display = 'none';
            modals.forEach(modal => modal.style.display = 'none');
            if (statusIndicator) statusIndicator.style.display = 'none';
            
            // Create a clone of the contract container for PDF generation
            const contractContainer = document.querySelector('.contract-container');
            const containerClone = contractContainer.cloneNode(true);
            
            // Remove any remaining interactive elements
            containerClone.querySelectorAll('button, .modal-overlay').forEach(el => el.remove());
            
            // Temporarily add clone to body for html2canvas capture
            containerClone.style.position = 'absolute';
            containerClone.style.left = '-9999px';
            containerClone.style.top = '0';
            containerClone.style.width = '210mm'; // A4 width
            containerClone.style.backgroundColor = 'white';
            document.body.appendChild(containerClone);
            
            // Generate canvas image using html2canvas
            const canvas = await html2canvas(containerClone, {
                scale: 2, // Higher resolution
                useCORS: true,
                allowTaint: true,
                backgroundColor: '#ffffff',
                width: 794, // A4 width in pixels at 96 DPI
                height: 1123, // A4 height in pixels at 96 DPI
                windowWidth: 794,
                windowHeight: 1123
            });
            
            // Remove the clone
            document.body.removeChild(containerClone);
            
            // Restore hidden elements
            if (actionButtons) actionButtons.style.display = '';
            modals.forEach(modal => modal.style.display = '');
            if (statusIndicator) statusIndicator.style.display = '';
            
            // Create PDF using jsPDF
            const { jsPDF } = window.jspdf;
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4'
            });
            
            // Add the image to PDF
            const imgData = canvas.toDataURL('image/png');
            const imgWidth = 210; // A4 width in mm
            const imgHeight = (canvas.height * imgWidth) / canvas.width;
            
            pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
            
            // Download the PDF
            const pdfBlob = pdf.output('blob');
            const url = URL.createObjectURL(pdfBlob);
            
            const a = document.createElement('a');
            a.href = url;
            a.download = `SAGMA-EDUSYMS-Contract-${this.contractData.id}.pdf`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
            this.showStatus('PDF downloaded successfully!', 'success');
            
            // Add to audit trail
            this.addToAuditTrail('pdf_downloaded', {
                timestamp: new Date().toISOString(),
                method: 'html2canvas'
            });
            
        } catch (error) {
            console.error('PDF generation failed:', error);
            this.showStatus('Failed to generate PDF: ' + error.message, 'error');
            
            // Fallback to print method
            this.fallbackPDFGeneration();
        }
    }
    
    fallbackPDFGeneration() {
        // Original print-based method as fallback
        const printWindow = window.open('', '_blank');
        
        if (!printWindow) {
            throw new Error('Please allow pop-ups to generate PDF');
        }

        // Clone the contract content
        const contractContent = document.querySelector('.contract-container').cloneNode(true);
        
        // Remove action buttons and modals
        contractContent.querySelector('.action-buttons')?.remove();
        contractContent.querySelectorAll('.modal-overlay').forEach(modal => modal.remove());
        
        // Write content to print window with proper A4 styling
        printWindow.document.write(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>SAGMA x eduSYMS Digital Service Agreement</title>
                <link rel="preconnect" href="https://fonts.googleapis.com">
                <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
                <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
                <style>
                    @page { 
                        size: A4; 
                        margin: 20mm; 
                    }
                    * { 
                        box-sizing: border-box; 
                    }
                    body { 
                        font-family: 'Poppins', sans-serif; 
                        margin: 0; 
                        padding: 0; 
                        background: white; 
                        color: #333;
                        line-height: 1.6;
                    }
                    .contract-container { 
                        max-width: 100%; 
                        margin: 0 auto; 
                        background: white;
                    }
                    .contract-header {
                        text-align: center;
                        margin-bottom: 40px;
                        padding-bottom: 20px;
                        border-bottom: 3px solid #90c23b;
                    }
                    .contract-title {
                        font-size: 24px;
                        font-weight: 700;
                        color: #1a1a2e;
                        margin-bottom: 10px;
                    }
                    .contract-subtitle {
                        font-size: 14px;
                        color: #666;
                        margin-bottom: 15px;
                    }
                    .section-title {
                        font-size: 18px;
                        font-weight: 600;
                        color: #1a1a2e;
                        margin: 25px 0 12px 0;
                        padding-bottom: 6px;
                        border-bottom: 2px solid #90c23b;
                    }
                    .clause-title {
                        font-size: 14px;
                        font-weight: 600;
                        color: #1a1a2e;
                        margin-bottom: 6px;
                    }
                    .clause-content {
                        font-size: 12px;
                        color: #555;
                        margin-bottom: 8px;
                    }
                    .parties-section {
                        margin-bottom: 25px;
                        display: grid;
                        grid-template-columns: 1fr 1fr;
                        gap: 20px;
                    }
                    .party-card {
                        background: #f8f9fb;
                        border: 1px solid #e0e0e0;
                        border-radius: 8px;
                        padding: 15px;
                    }
                    .party-title {
                        font-size: 16px;
                        font-weight: 600;
                        color: #4a8313;
                        margin-bottom: 10px;
                    }
                    .pricing-table {
                        width: 100%;
                        border-collapse: collapse;
                        margin: 15px 0;
                        font-size: 11px;
                    }
                    .pricing-table th {
                        background: #4a8313;
                        color: white;
                        padding: 8px;
                        text-align: left;
                        font-weight: 600;
                    }
                    .pricing-table td {
                        padding: 8px;
                        border: 1px solid #e0e0e0;
                    }
                    .pricing-table tr:nth-child(even) {
                        background: #f8f9fb;
                    }
                    .signature-section {
                        margin-top: 40px;
                        padding: 20px;
                        background: #f8f9fb;
                        border: 2px solid #90c23b;
                        border-radius: 8px;
                    }
                    .signature-grid {
                        display: grid;
                        grid-template-columns: 1fr 1fr;
                        gap: 30px;
                        margin-top: 15px;
                    }
                    .signature-field {
                        background: white;
                        border: 2px solid #ccc;
                        border-radius: 6px;
                        padding: 15px;
                        text-align: center;
                        page-break-inside: avoid;
                    }
                    .signature-field.signed {
                        border-color: #4a8313;
                    }
                    .signature-label {
                        font-weight: 600;
                        color: #1a1a2e;
                        margin-bottom: 8px;
                        font-size: 12px;
                    }
                    .signature-canvas {
                        border: 1px solid #ddd;
                        border-radius: 4px;
                        background: white;
                        max-width: 250px;
                        height: 120px;
                    }
                    .signature-date {
                        margin-top: 8px;
                        font-size: 10px;
                        color: #666;
                    }
                    strong { 
                        font-weight: 600; 
                        color: #1a1a2e;
                    }
                    .print-header {
                        text-align: center;
                        margin-bottom: 20px;
                        padding-bottom: 10px;
                        border-bottom: 1px solid #ddd;
                    }
                    .print-header h1 {
                        font-size: 20px;
                        margin: 0 0 5px 0;
                        color: #1a1a2e;
                    }
                    .print-header p {
                        margin: 0;
                        font-size: 11px;
                        color: #666;
                    }
                </style>
            </head>
            <body>
                <div class="print-header">
                    <h1>SAGMA x eduSYMS Digital Service Agreement</h1>
                    <p>Generated on: ${new Date().toLocaleString('en-ZA')}</p>
                </div>
                ${contractContent.outerHTML}
            </body>
            </html>
        `);
        
        printWindow.document.close();
        
        // Wait for content to load, then trigger print
        setTimeout(() => {
            printWindow.print();
            printWindow.close();
        }, 1000);
    }

    async sendEmailAPI(email, message, pdfBlob) {
        // Send email via Cloudflare Workers API
        const formData = new FormData();
        formData.append('to', email);
        formData.append('subject', `SAGMA x eduSYMS Digital Service Agreement - ${this.contractData.id}`);
        formData.append('message', message || 'Please find the attached contract for your review.');
        formData.append('pdf', pdfBlob, `contract-${this.contractData.id}.pdf`);
        formData.append('contractId', this.contractData.id);

        const response = await fetch('/api/contract/send-email', {
            method: 'POST',
            body: formData
        });

        if (!response.ok) {
            throw new Error(`Email API error: ${response.status}`);
        }

        return await response.json();
    }

    async sendWhatsAppAPI(whatsapp, message, pdfBlob) {
        // Send WhatsApp via existing OTP API system
        const phoneNumber = this.normalizePhoneNumber(whatsapp);
        
        const response = await fetch('/api/contract/send-whatsapp', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                to: phoneNumber,
                message: message || 'Please find the SAGMA x eduSYMS contract at the following link:',
                contractId: this.contractData.id,
                contractUrl: window.location.href
            })
        });

        if (!response.ok) {
            throw new Error(`WhatsApp API error: ${response.status}`);
        }

        return await response.json();
    }

    showModal(modalId) {
        document.getElementById(modalId).classList.add('active');
    }

    closeModal(modalId) {
        document.getElementById(modalId).classList.remove('active');
    }

    showStatus(message, type = 'success') {
        const indicator = document.getElementById('status-indicator');
        const messageEl = document.getElementById('status-message');
        
        messageEl.textContent = message;
        indicator.className = `status-indicator show ${type}`;
        
        setTimeout(() => {
            indicator.classList.remove('show');
        }, 5000);
    }

    isContractFullySigned() {
        return this.signatures.sagma && this.signatures.edusyms;
    }

    getContractStatus() {
        const sagmaSigned = !!this.signatures.sagma;
        const edusymsSigned = !!this.signatures.edusyms;
        
        if (sagmaSigned && edusymsSigned) {
            return 'Fully Executed';
        } else if (sagmaSigned || edusymsSigned) {
            return 'Partially Signed';
        } else {
            return 'Pending Signatures';
        }
    }

    handleFullySignedContract() {
        this.showStatus('🎉 Contract fully executed! Both parties have signed.', 'success');
        
        // Send confirmation emails to both parties
        this.sendExecutionNotifications();
        
        // Update contract status
        this.contractData.status = 'executed';
        this.addToAuditTrail('contract_executed', {
            timestamp: new Date().toISOString()
        });
    }

    async sendExecutionNotifications() {
        try {
            // Send execution notification to both parties
            await fetch('/api/contract/execution-notification', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    contractId: this.contractData.id,
                    signatures: this.signatures,
                    timestamp: new Date().toISOString()
                })
            });
        } catch (error) {
            console.error('Failed to send execution notifications:', error);
        }
    }

    addToAuditTrail(action, data) {
        const auditEntry = {
            action: action,
            data: data,
            timestamp: new Date().toISOString(),
            user: this.userPhone || 'anonymous',
            contractId: this.contractData.id
        };
        
        this.auditTrail.push(auditEntry);
        
        // Keep only last 50 audit entries
        if (this.auditTrail.length > 50) {
            this.auditTrail = this.auditTrail.slice(-50);
        }
        
        // Save audit trail
        localStorage.setItem('contract-audit-trail', JSON.stringify(this.auditTrail));
    }

    // Utility methods
    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    validatePhoneNumber(phone) {
        const re = /^\+?[\d\s\-\(\)]+$/;
        return re.test(phone) && phone.replace(/\D/g, '').length >= 10;
    }

    normalizePhoneNumber(phone) {
        return phone.replace(/\D/g, '');
    }

    getClientIP() {
        // This would typically come from a server-side call
        return 'client_ip';
    }

    // Public API methods
    getContractData() {
        return {
            ...this.contractData,
            signatures: this.signatures,
            status: this.getContractStatus(),
            auditTrail: this.auditTrail
        };
    }

    exportContractData() {
        const data = this.getContractData();
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `contract-data-${this.contractData.id}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
}

// Global functions for button onclick handlers
let contractManager;

function signContract(party) {
    contractManager.signContract(party);
}

function clearSignature(party) {
    contractManager.clearSignature(party);
}

function shareContract() {
    contractManager.shareContract();
}

function sendViaEmail() {
    contractManager.sendViaEmail();
}

function sendViaWhatsApp() {
    contractManager.sendViaWhatsApp();
}

function downloadPDF() {
    contractManager.downloadPDF();
}

function confirmSigner() {
    contractManager.confirmSigner();
}

function closeModal(modalId) {
    contractManager.closeModal(modalId);
}

// Initialize contract manager when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    contractManager = new ContractManager();
    
    // Make contractManager globally available for debugging
    window.contractManager = contractManager;
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ContractManager;
}
