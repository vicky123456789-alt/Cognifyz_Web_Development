// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const colorButton = document.getElementById('colorButton');
    const clickCounter = document.getElementById('clickCounter');
    const currentColor = document.getElementById('currentColor');
    const colorHistory = document.getElementById('colorHistory');
    const colorPresets = document.getElementById('colorPresets');
    const animationSpeed = document.getElementById('animationSpeed');
    const resetButton = document.getElementById('resetButton');
    const autoClickButton = document.getElementById('autoClickButton');
    
    // Initialize variables
    let clickCount = 0;
    let previousColors = [];
    let colorMode = 'default'; // 'default', 'rainbow', 'warm', 'cool'
    let speed = 'normal';
    
    // Define color sets
    const colorSets = {
        default: [
            { name: "Blue Gradient", gradient: "linear-gradient(135deg, #3498db, #2c3e50)" },
            { name: "Purple Gradient", gradient: "linear-gradient(135deg, #9b59b6, #8e44ad)" },
            { name: "Green Gradient", gradient: "linear-gradient(135deg, #2ecc71, #27ae60)" },
            { name: "Orange Gradient", gradient: "linear-gradient(135deg, #e67e22, #d35400)" },
            { name: "Red Gradient", gradient: "linear-gradient(135deg, #e74c3c, #c0392b)" },
            { name: "Pink Gradient", gradient: "linear-gradient(135deg, #fd79a8, #e84393)" },
            { name: "Teal Gradient", gradient: "linear-gradient(135deg, #00cec9, #00b894)" },
            { name: "Sunset Gradient", gradient: "linear-gradient(135deg, #fd9644, #fc5c65)" }
        ],
        
        rainbow: [
            { name: "Red", gradient: "linear-gradient(135deg, #ff7675, #d63031)" },
            { name: "Orange", gradient: "linear-gradient(135deg, #fab1a0, #e17055)" },
            { name: "Yellow", gradient: "linear-gradient(135deg, #ffeaa7, #fdcb6e)" },
            { name: "Green", gradient: "linear-gradient(135deg, #55efc4, #00b894)" },
            { name: "Blue", gradient: "linear-gradient(135deg, #74b9ff, #0984e3)" },
            { name: "Indigo", gradient: "linear-gradient(135deg, #a29bfe, #6c5ce7)" },
            { name: "Violet", gradient: "linear-gradient(135deg, #dfe6e9, #b2bec3)" }
        ],
        
        warm: [
            { name: "Warm Red", gradient: "linear-gradient(135deg, #ff6b6b, #ee5a24)" },
            { name: "Warm Orange", gradient: "linear-gradient(135deg, #ff9f43, #ff9f43)" },
            { name: "Warm Yellow", gradient: "linear-gradient(135deg, #feca57, #ff9f43)" },
            { name: "Warm Pink", gradient: "linear-gradient(135deg, #ff9ff3, #f368e0)" },
            { name: "Warm Brown", gradient: "linear-gradient(135deg, #cc8e35, #a55e1b)" }
        ],
        
        cool: [
            { name: "Cool Blue", gradient: "linear-gradient(135deg, #54a0ff, #2e86de)" },
            { name: "Cool Green", gradient: "linear-gradient(135deg, #1dd1a1, #10ac84)" },
            { name: "Cool Purple", gradient: "linear-gradient(135deg, #5f27cd, #341f97)" },
            { name: "Cool Teal", gradient: "linear-gradient(135deg, #00d2d3, #01a3a4)" },
            { name: "Cool Gray", gradient: "linear-gradient(135deg, #c8d6e5, #8395a7)" }
        ]
    };
    
    // Function to get a random color from the current set
    function getRandomColor() {
        const colors = colorSets[colorMode] || colorSets.default;
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    // Function to get the next color in sequence (for rainbow mode)
    function getSequentialColor() {
        const colors = colorSets[colorMode] || colorSets.default;
        return colors[clickCount % colors.length];
    }
    
    // Function to change button color
    function changeButtonColor() {
        // Remove previous animations
        colorButton.classList.remove('pulse-animation', 'glow-effect');
        
        // Get the new color
        let colorObj;
        if (colorMode === 'rainbow') {
            colorObj = getSequentialColor();
        } else {
            colorObj = getRandomColor();
        }
        
        // Apply the new color
        colorButton.style.background = colorObj.gradient;
        
        // Update color info
        currentColor.textContent = colorObj.name;
        previousColors.push(colorObj.name);
        
        // Keep only last 5 colors in history
        if (previousColors.length > 5) {
            previousColors.shift();
        }
        
        // Update history display
        colorHistory.textContent = previousColors.join(', ');
        
        // Add animation based on speed
        const speedMap = { fast: 0.2, normal: 0.3, slow: 0.5 };
        const duration = speedMap[speed] || 0.3;
        
        colorButton.style.transition = `all ${duration}s ease`;
        colorButton.classList.add('pulse-animation');
        
        // Add glow effect every 5 clicks
        if (clickCount % 5 === 0 && clickCount > 0) {
            colorButton.classList.add('glow-effect');
            setTimeout(() => {
                colorButton.classList.remove('glow-effect');
            }, 1000);
        }
    }
    
    // Function to handle button click
    function handleButtonClick() {
        // Increase click counter
        clickCount++;
        clickCounter.textContent = clickCount;
        
        // Change button color
        changeButtonColor();
        
        // Add a ripple effect
        createRipple(event);
        
        // Update button text animation
        const btnText = colorButton.querySelector('.btn-text');
        btnText.style.transform = 'scale(1.1)';
        setTimeout(() => {
            btnText.style.transform = 'scale(1)';
        }, 150);
    }
    
    // Function to create ripple effect on click
    function createRipple(event) {
        const button = event.currentTarget;
        const circle = document.createElement("span");
        const diameter = Math.max(button.clientWidth, button.clientHeight);
        const radius = diameter / 2;
        
        circle.style.width = circle.style.height = `${diameter}px`;
        circle.style.left = `${event.clientX - button.getBoundingClientRect().left - radius}px`;
        circle.style.top = `${event.clientY - button.getBoundingClientRect().top - radius}px`;
        circle.classList.add("ripple");
        
        // Add custom CSS for ripple
        circle.style.position = "absolute";
        circle.style.borderRadius = "50%";
        circle.style.backgroundColor = "rgba(255, 255, 255, 0.7)";
        circle.style.transform = "scale(0)";
        circle.style.animation = "ripple 0.6s linear";
        
        // Add the ripple to the button
        button.appendChild(circle);
        
        // Remove ripple after animation
        setTimeout(() => {
            circle.remove();
        }, 600);
    }
    
    // Add CSS for ripple animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Function to reset the counter
    function resetCounter() {
        clickCount = 0;
        clickCounter.textContent = clickCount;
        previousColors = [];
        colorHistory.textContent = "None";
        currentColor.textContent = "Blue Gradient";
        
        // Reset button to initial color
        colorButton.style.background = "linear-gradient(135deg, #3498db, #2c3e50)";
        
        // Add reset animation
        colorButton.classList.add('pulse-animation');
        setTimeout(() => {
            colorButton.classList.remove('pulse-animation');
        }, 300);
    }
    
    // Function to auto-click 3 times
    function autoClickThreeTimes() {
        let clicks = 0;
        const maxClicks = 3;
        const interval = 300; // ms between clicks
        
        // Disable auto-click button during animation
        autoClickButton.disabled = true;
        autoClickButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Auto-Clicking...';
        
        const autoClickInterval = setInterval(() => {
            // Simulate a click
            clickCount++;
            clickCounter.textContent = clickCount;
            changeButtonColor();
            
            clicks++;
            
            if (clicks >= maxClicks) {
                clearInterval(autoClickInterval);
                
                // Re-enable button
                setTimeout(() => {
                    autoClickButton.disabled = false;
                    autoClickButton.innerHTML = '<i class="fas fa-play"></i> Auto-Click (3x)';
                }, 500);
            }
        }, interval);
    }
    
    // Event Listeners
    colorButton.addEventListener('click', handleButtonClick);
    
    resetButton.addEventListener('click', resetCounter);
    
    autoClickButton.addEventListener('click', autoClickThreeTimes);
    
    colorPresets.addEventListener('change', function() {
        colorMode = this.value;
        // Update button color immediately when preset changes
        changeButtonColor();
    });
    
    animationSpeed.addEventListener('change', function() {
        speed = this.value;
    });
    
    // Initialize the display
    changeButtonColor();
    
    // Add some initial instructions to console
    console.log("Interactive Button Demo Loaded!");
    console.log("Click the button to change its color!");
    console.log("Try different color presets from the dropdown.");
});