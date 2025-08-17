// Health Tracker Application
class HealthTracker {
    constructor() {
        this.metrics = this.loadData();
        this.targets = {
            weight: 150,
            exercise: 30,
            water: 8,
            sleep: 8
        };
        this.init();
    }

    init() {
        this.updateDate();
        this.updateDisplay();
        this.bindEvents();
    }

    updateDate() {
        const now = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        document.getElementById('current-date').textContent = now.toLocaleDateString('en-US', options);
    }

    loadData() {
        try {
            const stored = localStorage.getItem('personal-health-tracker');
            if (stored) {
                return { ...this.getDefaultMetrics(), ...JSON.parse(stored) };
            }
        } catch (error) {
            console.error('Failed to load health data:', error);
        }
        return this.getDefaultMetrics();
    }

    getDefaultMetrics() {
        return {
            weight: 0,
            exercise: 0,
            water: 0,
            sleep: 0
        };
    }

    saveData() {
        try {
            localStorage.setItem('personal-health-tracker', JSON.stringify(this.metrics));
        } catch (error) {
            console.error('Failed to save health data:', error);
        }
    }

    updateDisplay() {
        Object.keys(this.metrics).forEach(key => {
            const value = this.metrics[key];
            const target = this.targets[key];
            const progress = Math.min((value / target) * 100, 100);
            const isOnTrack = value >= target;

            // Update value display
            document.getElementById(`${key}-value`).textContent = value;
            
            // Update progress bar
            document.getElementById(`${key}-bar`).style.width = `${progress}%`;
            document.getElementById(`${key}-progress`).textContent = `${Math.round(progress)}%`;
            
            // Show/hide trend icon
            const trendIcon = document.getElementById(`${key}-trend`);
            if (isOnTrack) {
                trendIcon.style.display = 'block';
            } else {
                trendIcon.style.display = 'none';
            }

            // Update form inputs
            const input = document.getElementById(`${key}-input`);
            if (input) {
                input.value = value;
            }
        });
    }

    updateMetric(key, value) {
        this.metrics[key] = parseFloat(value) || 0;
        this.saveData();
        this.updateDisplay();
    }

    bindEvents() {
        // Toggle update form
        const toggleBtn = document.getElementById('toggle-update');
        const updateForm = document.getElementById('update-form');
        const plusIcon = document.getElementById('plus-icon');
        const btnText = document.getElementById('btn-text');

        toggleBtn.addEventListener('click', () => {
            const isVisible = updateForm.style.display !== 'none';
            
            if (isVisible) {
                updateForm.style.display = 'none';
                toggleBtn.classList.remove('active');
                btnText.textContent = 'Update Metrics';
            } else {
                updateForm.style.display = 'block';
                toggleBtn.classList.add('active');
                btnText.textContent = 'Close';
            }
        });

        // Save button
        const saveBtn = document.getElementById('save-btn');
        saveBtn.addEventListener('click', () => {
            Object.keys(this.metrics).forEach(key => {
                const input = document.getElementById(`${key}-input`);
                if (input && input.value !== '') {
                    this.updateMetric(key, input.value);
                }
            });
            
            // Close form after saving
            updateForm.style.display = 'none';
            toggleBtn.classList.remove('active');
            btnText.textContent = 'Update Metrics';
            
            // Show success feedback
            this.showSuccessMessage();
        });

        // Real-time input updates
        Object.keys(this.metrics).forEach(key => {
            const input = document.getElementById(`${key}-input`);
            if (input) {
                input.addEventListener('input', (e) => {
                    if (e.target.value !== '') {
                        this.updateMetric(key, e.target.value);
                    }
                });
            }
        });

        // Add hover effects to metric cards
        const metricCards = document.querySelectorAll('.metric-card');
        metricCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-4px)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0)';
            });
        });
    }

    showSuccessMessage() {
        // Create and show a temporary success message
        const message = document.createElement('div');
        message.textContent = 'Health metrics updated successfully!';
        message.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #10b981, #3b82f6);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 0.5rem;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 1000;
            font-weight: 500;
            animation: slideInRight 0.3s ease;
        `;

        // Add animation keyframes
        if (!document.getElementById('success-animation-style')) {
            const style = document.createElement('style');
            style.id = 'success-animation-style';
            style.textContent = `
                @keyframes slideInRight {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
            `;
            document.head.appendChild(style);
        }

        document.body.appendChild(message);

        // Remove message after 3 seconds
        setTimeout(() => {
            message.style.animation = 'slideInRight 0.3s ease reverse';
            setTimeout(() => {
                if (message.parentNode) {
                    message.parentNode.removeChild(message);
                }
            }, 300);
        }, 3000);
    }

    // Method to reset all data (for testing)
    resetData() {
        this.metrics = this.getDefaultMetrics();
        this.saveData();
        this.updateDisplay();
    }

    // Method to set sample data (for demonstration)
    setSampleData() {
        this.metrics = {
            weight: 145,
            exercise: 25,
            water: 6,
            sleep: 7.5
        };
        this.saveData();
        this.updateDisplay();
    }
}

// Initialize the application when the page loads
document.addEventListener('DOMContentLoaded', () => {
    const tracker = new HealthTracker();
    
    // Make tracker available globally for debugging
    window.healthTracker = tracker;
    
    // Add some sample data if no data exists
    const hasData = Object.values(tracker.metrics).some(value => value > 0);
    if (!hasData) {
        // Optionally set some sample data for demonstration
        // tracker.setSampleData();
    }
});

// Add some utility functions for enhanced user experience
document.addEventListener('DOMContentLoaded', () => {
    // Add smooth scrolling for any internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Press 'U' to toggle update form
        if (e.key.toLowerCase() === 'u' && !e.ctrlKey && !e.altKey) {
            const activeElement = document.activeElement;
            if (activeElement.tagName !== 'INPUT' && activeElement.tagName !== 'TEXTAREA') {
                document.getElementById('toggle-update').click();
            }
        }
        
        // Press 'S' to save (when form is open)
        if (e.key.toLowerCase() === 's' && !e.ctrlKey && !e.altKey) {
            const updateForm = document.getElementById('update-form');
            if (updateForm.style.display !== 'none') {
                e.preventDefault();
                document.getElementById('save-btn').click();
            }
        }
    });

    // Add visual feedback for form interactions
    const inputs = document.querySelectorAll('input[type="number"]');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.style.transform = 'scale(1.02)';
            input.parentElement.style.transition = 'transform 0.2s ease';
        });
        
        input.addEventListener('blur', () => {
            input.parentElement.style.transform = 'scale(1)';
        });
    });
});