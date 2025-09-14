// Debug script for HTML-CSS integration analysis
console.log('=== MEREMPAH CSS DEBUG START ===');

// 1. CSS Loading Test
function testCSSLoading() {
    const cssLink = document.querySelector('link[href*="style.css"]');
    if (cssLink) {
        console.log('✅ CSS file linked:', cssLink.href);

        // Check if CSS is loaded
        const testElement = document.createElement('div');
        testElement.style.cssText = 'position: absolute; visibility: hidden;';
        testElement.className = 'css-test-element';
        document.body.appendChild(testElement);

        // Test if CSS variables are working
        const computedStyle = getComputedStyle(testElement);
        const primaryColor = computedStyle.getPropertyValue('--color-primary');

        if (primaryColor) {
            console.log('✅ CSS variables loaded:', primaryColor.trim());
        } else {
            console.error('❌ CSS variables not loaded');
        }

        document.body.removeChild(testElement);
    } else {
        console.error('❌ CSS file not linked');
    }
}

// 2. Inline Styles Detection
function detectInlineStyles() {
    const elementsWithInlineStyles = document.querySelectorAll('[style]');
    console.log(`📊 Found ${elementsWithInlineStyles.length} elements with inline styles`);

    if (elementsWithInlineStyles.length > 0) {
        console.warn('⚠️  Inline styles detected (violates separation of concerns):');
        elementsWithInlineStyles.forEach((el, index) => {
            console.log(`   ${index + 1}. ${el.tagName}${el.className ? '.' + el.className : ''}: ${el.getAttribute('style')}`);
        });
    }
}

// 3. CSS Specificity Analysis
function analyzeSpecificity() {
    const allElements = document.querySelectorAll('*');
    let specificityIssues = 0;

    console.log('🔍 Analyzing CSS specificity...');

    allElements.forEach(el => {
        const computed = getComputedStyle(el);
        const cssText = el.style.cssText;

        // Check for !important usage
        if (cssText.includes('!important')) {
            specificityIssues++;
            console.warn(`⚠️  !important found on ${el.tagName}.${el.className || 'no-class'}`);
        }
    });

    console.log(`📊 Specificity issues found: ${specificityIssues}`);
}

// 4. Responsive Design Test
function testResponsiveDesign() {
    const viewport = document.querySelector('meta[name="viewport"]');
    if (viewport) {
        console.log('✅ Viewport meta tag found:', viewport.content);
    } else {
        console.error('❌ Viewport meta tag missing');
    }

    // Test current screen size
    console.log(`📱 Current screen size: ${window.innerWidth}x${window.innerHeight}`);

    // Test container responsiveness
    const containers = document.querySelectorAll('.container');
    containers.forEach((container, index) => {
        const rect = container.getBoundingClientRect();
        console.log(`📐 Container ${index + 1} width: ${rect.width}px`);
    });
}

// 5. Performance Analysis
function analyzePerformance() {
    // Check CSS file size (approximate)
    const cssLink = document.querySelector('link[href*="style.css"]');
    if (cssLink) {
        console.log('📊 CSS file URL:', cssLink.href);

        // Check for unused CSS classes (basic check)
        const definedClasses = [];
        const usedClasses = new Set();

        // Get all class definitions from CSS (simplified)
        document.styleSheets.forEach(sheet => {
            try {
                Array.from(sheet.cssRules).forEach(rule => {
                    if (rule.selectorText && rule.selectorText.includes('.')) {
                        const classes = rule.selectorText.match(/\.[\w-]+/g);
                        if (classes) {
                            definedClasses.push(...classes.map(c => c.substring(1)));
                        }
                    }
                });
            } catch (e) {
                // CORS or other issues
            }
        });

        // Get all used classes
        document.querySelectorAll('[class]').forEach(el => {
            el.classList.forEach(cls => usedClasses.add(cls));
        });

        console.log(`📊 Defined CSS classes: ${definedClasses.length}`);
        console.log(`📊 Used CSS classes: ${usedClasses.size}`);
    }
}

// Run all tests
document.addEventListener('DOMContentLoaded', function() {
    testCSSLoading();
    detectInlineStyles();
    analyzeSpecificity();
    testResponsiveDesign();
    analyzePerformance();

    console.log('=== MEREMPAH CSS DEBUG END ===');
});

// Additional real-time monitoring
window.addEventListener('resize', function() {
    console.log(`📱 Window resized: ${window.innerWidth}x${window.innerHeight}`);
});