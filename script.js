// Modern Metal Fabrication Calculator with Multi-step Experience
class MetalFabricationCalculator {
    constructor() {
        this.currentStep = 1;
        this.totalSteps = 5;
        this.initializeElements();
        this.bindEvents();
        this.setupThemeToggle();
        this.setupStepNavigation();
        this.setupCardInteractions();
        this.setupUnitConversion();
        this.setupCustomFinish();
        this.setupDesignUpload();
        this.setupShippingToggle();
        this.setupQuickThickness();
        this.updateProgress();
        this.setupQuoteModal();
        
        // Business settings (not shown to user)
        this.laborRate = 25; // Fixed labor rate $25/hour
        this.shippingRate = 2.50; // Fixed shipping rate $2.50/mile
        this.markup = 15; // Fixed 15% markup
    }

    initializeElements() {
        // Theme & palette controls
        this.themeToggle = document.getElementById('themeToggle');
        
        // Progress elements
        this.progressFill = document.getElementById('progressFill');
        this.progressContainer = document.querySelector('.progress-container');
        this.steps = document.querySelectorAll('.step');
        
        // Form elements
        this.formSteps = document.querySelectorAll('.form-step');
        
        // Input elements
        this.materialCards = document.querySelectorAll('.material-card');
        this.thicknessInput = document.getElementById('thickness');
        this.lengthInput = document.getElementById('length');
        this.widthInput = document.getElementById('width');
        this.finishCards = document.querySelectorAll('.finish-card');
        this.customFinishGroup = document.getElementById('customFinishGroup');
        this.customFinishCost = document.getElementById('customFinishCost');
        this.shippingCards = document.querySelectorAll('.shipping-card');
        this.shippingDetails = document.getElementById('shippingDetails');
        this.distanceInput = document.getElementById('distance');

        // Unit toggle
        this.unitButtons = document.querySelectorAll('[data-unit]');

        // Results elements
        this.materialCostEl = document.getElementById('materialCost');
        this.finishCostEl = document.getElementById('finishCost');
        this.laborCostEl = document.getElementById('laborCost');
        this.shippingCostEl = document.getElementById('shippingCost');
        this.subtotalEl = document.getElementById('subtotal');
        this.markupAmountEl = document.getElementById('markupAmount');
        this.totalCostEl = document.getElementById('totalCost');
        this.weightEl = document.getElementById('weight');
        this.surfaceAreaEl = document.getElementById('surfaceArea');
        this.volumeEl = document.getElementById('volume');
        this.laborHoursEl = document.getElementById('laborHours');

        // Action buttons
        this.exportBtn = document.getElementById('exportBtn');
        this.resetBtn = document.getElementById('resetBtn');
    }

    bindEvents() {
        // Real-time calculation triggers
        const inputs = [
            this.thicknessInput, this.lengthInput, this.widthInput,
            this.customFinishCost, this.distanceInput
        ];

        inputs.forEach(input => {
            if (input) {
                input.addEventListener('input', () => this.calculatePrice());
                input.addEventListener('change', () => this.calculatePrice());
            }
        });

        // Action button events
        this.exportBtn.addEventListener('click', () => this.exportQuote());
        this.resetBtn.addEventListener('click', () => this.resetCalculator());
    }

    setupThemeToggle() {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            document.documentElement.setAttribute('data-theme', savedTheme);
        } else {
            // Default to system preference by not forcing a theme attribute
            document.documentElement.removeAttribute('data-theme');
        }
        
        this.themeToggle.addEventListener('click', () => {
            const attrTheme = document.documentElement.getAttribute('data-theme');
            const systemDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
            const currentTheme = attrTheme || (systemDark ? 'dark' : 'light');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }

    // palette switcher removed per new design

    setupStepNavigation() {
        window.nextStep = () => this.nextStep();
        window.prevStep = () => this.prevStep();
        window.calculatePrice = () => this.calculatePrice();
    }

    setupCardInteractions() {
        this.materialCards.forEach(card => {
            card.addEventListener('click', () => {
                const radio = card.querySelector('input[type="radio"]');
                radio.checked = true;
                this.calculatePrice();
            });
        });

        this.finishCards.forEach(card => {
            card.addEventListener('click', () => {
                const radio = card.querySelector('input[type="radio"]');
                radio.checked = true;
                if (radio.value === 'custom') {
                    this.customFinishGroup.style.display = 'block';
                    this.customFinishCost.required = true;
                } else {
                    this.customFinishGroup.style.display = 'none';
                    this.customFinishCost.required = false;
                }
                this.calculatePrice();
            });
        });

        this.shippingCards.forEach(card => {
            card.addEventListener('click', () => {
                const radio = card.querySelector('input[type="radio"]');
                radio.checked = true;
                if (radio.value === 'local') {
                    this.shippingDetails.style.display = 'none';
                    this.distanceInput.value = '';
                    this.distanceInput.required = false;
                } else {
                    this.shippingDetails.style.display = 'block';
                    this.distanceInput.required = true;
                }
                this.calculatePrice();
            });
        });
    }

    setupUnitConversion() {
        let isMetric = false;
        this.unitButtons.forEach((button) => {
            button.addEventListener('click', () => {
                this.unitButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                const newIsMetric = button.getAttribute('data-unit') === 'mm';
                if (newIsMetric !== isMetric) {
                    if (newIsMetric) {
                        if (this.lengthInput.value) this.lengthInput.value = (parseFloat(this.lengthInput.value) * 25.4).toFixed(1);
                        if (this.widthInput.value) this.widthInput.value = (parseFloat(this.widthInput.value) * 25.4).toFixed(1);
                        this.lengthInput.placeholder = '1219.2';
                        this.widthInput.placeholder = '609.6';
                    } else {
                        if (this.lengthInput.value) this.lengthInput.value = (parseFloat(this.lengthInput.value) / 25.4).toFixed(2);
                        if (this.widthInput.value) this.widthInput.value = (parseFloat(this.widthInput.value) / 25.4).toFixed(2);
                        this.lengthInput.placeholder = '48';
                        this.widthInput.placeholder = '24';
                    }
                    isMetric = newIsMetric;
                    this.calculatePrice();
                }
            });
        });
    }

    setupCustomFinish() {}
    
    setupDesignUpload() {
        const dropzone = document.getElementById('dropzone');
        const input = document.getElementById('designFiles');
        const list = document.getElementById('designFileList');
        if (!dropzone || !input || !list) return;

        const accepted = [
            '.sldprt','.sldasm','.slddrw', // SolidWorks Part/Assembly/Drawing
            '.step','.stp',                 // STEP
            '.iges','.igs',                 // IGES
            '.x_t','.x_b',                  // Parasolid XT/XB
            '.stl','.dxf','.dwg',          // STL, DXF, DWG
            '.zip'                          // Zipped packages
        ];

        const handleFiles = (files) => {
            const items = Array.from(files).filter(f => {
                const ext = `.${f.name.split('.').pop().toLowerCase()}`;
                return accepted.includes(ext);
            });
            items.forEach(file => {
                const li = document.createElement('li');
                const name = document.createElement('span');
                name.className = 'name';
                name.textContent = file.name;
                const size = document.createElement('span');
                size.className = 'size';
                size.textContent = `(${(file.size/1024/1024).toFixed(2)} MB)`;
                li.appendChild(name);
                li.appendChild(size);
                list.appendChild(li);
            });
        };

        dropzone.addEventListener('click', () => input.click());
        dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('dragover'); });
        dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
        dropzone.addEventListener('drop', (e) => {
            e.preventDefault(); dropzone.classList.remove('dragover');
            if (e.dataTransfer?.files?.length) handleFiles(e.dataTransfer.files);
        });
        input.addEventListener('change', () => handleFiles(input.files));
    }

    setupQuoteModal() {
        const modal = document.getElementById('quoteModal');
        const openBtn = document.getElementById('openQuoteModalBtn');
        const formView = document.getElementById('quoteFormView');
        const successView = document.getElementById('quoteSuccessView');
        const form = document.getElementById('quoteForm');
        if (!modal || !openBtn || !form || !formView || !successView) return;

        const setOpen = (open) => {
            modal.setAttribute('aria-hidden', open ? 'false' : 'true');
            if (open) {
                formView.hidden = false; successView.hidden = true;
                setTimeout(() => document.getElementById('qName')?.focus(), 0);
            }
        };
        openBtn.addEventListener('click', () => setOpen(true));
        const closeAll = (e) => { e?.preventDefault?.(); setOpen(false); };
        modal.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeAll));
        modal.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            // Demo: pretend to submit
            formView.hidden = true;
            successView.hidden = false;
        });

        // Success view close acts like X/backdrop close
        successView.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeAll));
    }
    setupShippingToggle() {}

    setupQuickThickness() {
        const quickButtons = document.querySelectorAll('.quick-btn');
        quickButtons.forEach(button => {
            button.addEventListener('click', () => {
                const thickness = button.getAttribute('data-thickness');
                this.thicknessInput.value = thickness;
                // active style toggle
                quickButtons.forEach(b => b.classList.remove('active'));
                button.classList.add('active');
                this.calculatePrice();
            });
        });
    }

    nextStep() {
        if (this.currentStep < this.totalSteps) {
            this.currentStep += 1;
            this.updateStepDisplay();
            this.updateProgress();
            // Only auto-calc on entering step 5 after step 4 (shipping) has had a chance to set values
            if (this.currentStep === 5) {
                this.calculatePrice();
            }
            return;
        }
    }

    prevStep() {
        if (this.currentStep > 1) {
            this.currentStep--;
            this.updateStepDisplay();
            this.updateProgress();
        }
    }

    updateStepDisplay() {
        this.formSteps.forEach((step, index) => {
            if (index + 1 === this.currentStep) step.classList.add('active');
            else step.classList.remove('active');
        });
    }

    updateProgress() {
        const progressPercentage = (this.currentStep / this.totalSteps) * 100;
        this.progressFill.style.width = `${progressPercentage}%`;
        this.progressContainer?.setAttribute('aria-valuenow', String(this.currentStep));

        this.steps.forEach((step, index) => {
            const stepNumber = index + 1;
            step.classList.remove('active', 'completed');
            if (stepNumber === this.currentStep) step.classList.add('active');
            else if (stepNumber < this.currentStep) step.classList.add('completed');
        });
    }

    calculateLaborHours(material, weight, surfaceArea, thickness) {
        let baseHours = surfaceArea * 0.5; // cutting, handling
        const complexity = {
            '304': 1.0,
            '316': 1.2,
            '316L': 1.3,
            '6061': 0.8,
            '5052': 0.9,
            'titanium': 2.5,
            'copper110': 1.4
        }[material] || 1.0;
        const thicknessFactor = Math.max(0.5, thickness * 4);
        const weightFactor = Math.max(1.0, weight / 50);
        return Math.max(1, Math.min(20, baseHours * complexity * thicknessFactor * weightFactor));
    }

    getInputValues() {
        const selectedMaterial = document.querySelector('.material-card input[type="radio"]:checked');
        const selectedFinish = document.querySelector('.finish-card input[type="radio"]:checked');
        const selectedShipping = document.querySelector('.shipping-card input[type="radio"]:checked');
        const isMetric = document.querySelector('[data-unit="mm"]').classList.contains('active');

        return {
            material: {
                type: selectedMaterial ? selectedMaterial.value : '',
                density: selectedMaterial ? parseFloat(selectedMaterial.closest('.material-card').getAttribute('data-density')) : 0,
                costPerPound: selectedMaterial ? parseFloat(selectedMaterial.closest('.material-card').getAttribute('data-cost')) : 0
            },
            thickness: parseFloat(this.thicknessInput.value) || 0,
            length: parseFloat(this.lengthInput.value) || 0,
            width: parseFloat(this.widthInput.value) || 0,
            finish: {
                type: selectedFinish ? selectedFinish.value : '',
                costPerSqFt: selectedFinish && selectedFinish.value === 'custom'
                    ? parseFloat(this.customFinishCost.value) || 0
                    : selectedFinish ? parseFloat(selectedFinish.closest('.finish-card').getAttribute('data-cost')) || 0 : 0
            },
            shipping: {
                type: selectedShipping ? selectedShipping.value : 'flatbed',
                distance: parseFloat(this.distanceInput.value) || 0
            },
            isMetric
        };
    }

    calculatePrice() {
        const values = this.getInputValues();
        let { length, width } = values;
        if (values.isMetric) {
            length = length / 25.4;
            width = width / 25.4;
        }
        const volume = length * width * values.thickness;
        const weight = volume * values.material.density;
        const materialCost = weight * values.material.costPerPound;
        const surfaceArea = (length * width * 2) / 144;
        const finishCost = surfaceArea * values.finish.costPerSqFt;
        const laborHours = this.calculateLaborHours(values.material.type, weight, surfaceArea, values.thickness);
        const laborCost = laborHours * this.laborRate;
        const shippingCost = values.shipping.type === 'flatbed' ? values.shipping.distance * this.shippingRate : 0;
        const subtotal = materialCost + finishCost + laborCost + shippingCost;
        const markupAmount = subtotal * (this.markup / 100);
        const totalCost = subtotal + markupAmount;

        this.updateDisplay({ materialCost, finishCost, laborCost, shippingCost, subtotal, markupAmount, totalCost, weight, surfaceArea, volume, laborHours });
    }

    updateDisplay(values) {
        const currency = v => `$${v.toFixed(2)}`;
        const fmt = {
            weight: v => `${v.toFixed(2)} lbs`,
            area: v => `${v.toFixed(2)} sq ft`,
            volume: v => `${v.toFixed(2)} cu in`,
            hours: v => `${v.toFixed(1)} hours`
        };
        this.materialCostEl.textContent = currency(values.materialCost);
        this.finishCostEl.textContent = currency(values.finishCost);
        this.laborCostEl.textContent = currency(values.laborCost);
        this.shippingCostEl.textContent = currency(values.shippingCost);
        this.subtotalEl.textContent = currency(values.subtotal);
        this.markupAmountEl.textContent = currency(values.markupAmount);
        this.totalCostEl.textContent = currency(values.totalCost);
        this.weightEl.textContent = fmt.weight(values.weight);
        this.surfaceAreaEl.textContent = fmt.area(values.surfaceArea);
        this.volumeEl.textContent = fmt.volume(values.volume);
        this.laborHoursEl.textContent = fmt.hours(values.laborHours);
    }

    resetCalculator() {
        document.getElementById('calculatorForm').reset();
        this.currentStep = 1;
        this.updateStepDisplay();
        this.updateProgress();
        this.unitButtons.forEach((btn, i) => btn.classList.toggle('active', i === 0));
        this.customFinishGroup.style.display = 'none';
        this.shippingDetails.style.display = 'block';
        document.querySelectorAll('input[type="radio"]').forEach(r => (r.checked = false));
        this.calculatePrice();
    }

    exportQuote() {
        const values = this.getInputValues();
        const isMetric = values.isMetric;
        const materialCost = parseFloat(this.materialCostEl.textContent.replace('$', ''));
        const finishCost = parseFloat(this.finishCostEl.textContent.replace('$', ''));
        const laborCost = parseFloat(this.laborCostEl.textContent.replace('$', ''));
        const shippingCost = parseFloat(this.shippingCostEl.textContent.replace('$', ''));
        const totalCost = parseFloat(this.totalCostEl.textContent.replace('$', ''));
        const laborHours = parseFloat(this.laborHoursEl.textContent.replace(' hours', ''));
        const selectedMaterial = document.querySelector('.material-card input[type="radio"]:checked');
        const selectedFinish = document.querySelector('.finish-card input[type="radio"]:checked');
        const selectedShipping = document.querySelector('.shipping-card input[type="radio"]:checked');
        const quote = {
            date: new Date().toLocaleDateString(),
            material: selectedMaterial ? selectedMaterial.closest('.material-card').querySelector('.material-name').textContent : 'Not selected',
            dimensions: `${values.length}${isMetric ? 'mm' : '"'} × ${values.width}${isMetric ? 'mm' : '"'} × ${values.thickness}"`,
            finish: selectedFinish ? selectedFinish.closest('.finish-card').querySelector('.finish-name').textContent : 'No finish',
            labor: `${laborHours} hours at $${this.laborRate}/hr (automatically calculated)`,
            shipping: selectedShipping && selectedShipping.value === 'local' ? 'Local pickup' : `${values.shipping.distance} miles at $${this.shippingRate}/mile`,
            breakdown: { material: materialCost, finish: finishCost, labor: laborCost, shipping: shippingCost, total: totalCost }
        };
        const content = this.generateQuoteContent(quote);
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `metal-fabrication-estimate-${new Date().toISOString().split('T')[0]}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    generateQuoteContent(quote) {
        return `METALFAB PRO - ESTIMATE
Generated: ${quote.date}

PROJECT SPECIFICATIONS:
Material: ${quote.material}
Dimensions: ${quote.dimensions}
Finish: ${quote.finish}
Labor: ${quote.labor}
Shipping: ${quote.shipping}

COST BREAKDOWN:
Material Cost: $${quote.breakdown.material.toFixed(2)}
Finish Cost: $${quote.breakdown.finish.toFixed(2)}
Labor Cost: $${quote.breakdown.labor.toFixed(2)}
Shipping Cost: $${quote.breakdown.shipping.toFixed(2)}

TOTAL COST: $${quote.breakdown.total.toFixed(2)}

---
This estimate is valid for 30 days from the date of generation.
Please contact us for any questions or modifications.`;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new MetalFabricationCalculator();
});

function loadExample() {
    const calculator = new MetalFabricationCalculator();
    const materialCard = document.querySelector('[data-material="304"]');
    if (materialCard) materialCard.querySelector('input[type="radio"]').checked = true;
    calculator.thicknessInput.value = '0.125';
    calculator.lengthInput.value = '48';
    calculator.widthInput.value = '24';
    const powderCoatCard = document.querySelector('[data-finish="powder_coat"]');
    if (powderCoatCard) powderCoatCard.querySelector('input[type="radio"]').checked = true;
    const flatbedCard = document.querySelector('[data-shipping="flatbed"]');
    if (flatbedCard) flatbedCard.querySelector('input[type="radio"]').checked = true;
    calculator.distanceInput.value = '100';
    calculator.calculatePrice();
}

// Example loader kept for development reference; disabled for production
// loadExample();
