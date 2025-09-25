// ProteinPackedPlate - Main JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Global App State
const AppState = {
    currentUser: null,
    mealPlans: [],
    favoriteRecipes: [],
    userPreferences: {},
    nutritionGoals: {}
};

// Initialize Application
function initializeApp() {
    setupEventListeners();
    loadUserPreferences();
    initializeModals();
    setupMobileMenu();
    setupStickyHeader();
    setupSearchFunctionality();
    setupNewsletterForm();
    loadInitialContent();
}

// Setup Event Listeners
function setupEventListeners() {
    // Tool navigation
    document.querySelectorAll('[onclick^="open"]').forEach(element => {
        const functionName = element.getAttribute('onclick').match(/(\w+)\(/)[1];
        element.addEventListener('click', function(e) {
            e.preventDefault();
            window[functionName]();
        });
    });
    
    // Suggestion tags
    document.querySelectorAll('.suggestion-tag').forEach(tag => {
        tag.addEventListener('click', function() {
            const searchTerm = this.textContent.trim();
            performSearch(searchTerm);
        });
    });
    
    // Scroll animations
    setupScrollAnimations();
}

// Mobile Menu Setup
function setupMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
            const icon = this.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });
    }
}

// Sticky Header Setup
function setupStickyHeader() {
    const header = document.getElementById('header');
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', function() {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            header.classList.add('shadow-medium');
        } else {
            header.classList.remove('shadow-medium');
        }
        
        lastScrollY = currentScrollY;
    });
}

// Search Functionality
function setupSearchFunctionality() {
    const heroSearch = document.getElementById('hero-search');
    
    if (heroSearch) {
        heroSearch.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch(this.value);
            }
        });
        
        // Auto-complete suggestions
        heroSearch.addEventListener('input', function() {
            showSearchSuggestions(this.value);
        });
    }
}

// Newsletter Form Setup
function setupNewsletterForm() {
    const newsletterForm = document.getElementById('newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email-input').value;
            const button = this.querySelector('button[type="submit"]');
            
            // Add loading state
            button.classList.add('btn-loading');
            button.disabled = true;
            
            // Simulate newsletter signup
            setTimeout(() => {
                showNotification('success', 'Thank you! Your free 7-day meal plan is on its way to your inbox.');
                this.reset();
                button.classList.remove('btn-loading');
                button.disabled = false;
            }, 2000);
        });
    }
}

// AI Tool Functions
function openMealPlanner() {
    showModal('meal-planner-modal');
}

function openProteinCalculator() {
    showModal('protein-calculator-modal');
}

function openGroceryGenerator() {
    showModal('grocery-generator-modal');
}

function openMealPrepScheduler() {
    showModal('meal-prep-scheduler-modal');
}

// Modal Management
function initializeModals() {
    // Create modal container if it doesn't exist
    if (!document.getElementById('modal-container')) {
        const modalContainer = document.createElement('div');
        modalContainer.id = 'modal-container';
        modalContainer.className = 'fixed inset-0 z-50 hidden';
        document.body.appendChild(modalContainer);
    }
}

function showModal(modalType) {
    const modalContainer = document.getElementById('modal-container');
    modalContainer.innerHTML = getModalContent(modalType);
    modalContainer.classList.remove('hidden');
    
    // Add event listener to close modal
    modalContainer.addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal();
        }
    });
    
    // Initialize modal-specific functionality
    initializeModalFunctionality(modalType);
}

function closeModal() {
    const modalContainer = document.getElementById('modal-container');
    modalContainer.classList.add('hidden');
    modalContainer.innerHTML = '';
}

function getModalContent(modalType) {
    switch (modalType) {
        case 'meal-planner-modal':
            return getMealPlannerModalContent();
        case 'protein-calculator-modal':
            return getProteinCalculatorModalContent();
        case 'grocery-generator-modal':
            return getGroceryGeneratorModalContent();
        case 'meal-prep-scheduler-modal':
            return getMealPrepSchedulerModalContent();
        default:
            return '';
    }
}

// Modal Content Templates
function getMealPlannerModalContent() {
    return `
        <div class="modal-backdrop fixed inset-0 flex items-center justify-center p-4">
            <div class="modal-content bg-white rounded-3xl p-8 max-w-2xl w-full max-h-screen overflow-y-auto">
                <div class="flex justify-between items-center mb-6">
                    <h2 class="text-3xl font-bold text-primary-gray-900">AI Meal Planner</h2>
                    <button onclick="closeModal()" class="w-10 h-10 rounded-full bg-primary-gray-100 hover:bg-primary-gray-200 flex items-center justify-center transition-colors duration-200">
                        <i class="fas fa-times text-primary-gray-600"></i>
                    </button>
                </div>
                
                <form id="meal-planner-form" class="space-y-6">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label class="block text-sm font-medium text-primary-gray-700 mb-2">
                                <i class="fas fa-dollar-sign mr-2 text-green-600"></i>Weekly Budget
                            </label>
                            <input type="number" id="budget" min="20" max="500" placeholder="e.g., 75" 
                                class="w-full px-4 py-3 border border-primary-gray-200 rounded-xl focus:ring-2 focus:ring-primary-red focus:border-transparent transition-all duration-200">
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-primary-gray-700 mb-2">
                                <i class="fas fa-dumbbell mr-2 text-primary-blue"></i>Daily Protein Goal (g)
                            </label>
                            <input type="number" id="protein-goal" min="50" max="300" placeholder="e.g., 120" 
                                class="w-full px-4 py-3 border border-primary-gray-200 rounded-xl focus:ring-2 focus:ring-primary-red focus:border-transparent transition-all duration-200">
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-primary-gray-700 mb-2">
                                <i class="fas fa-utensils mr-2 text-primary-red"></i>Meals per Day
                            </label>
                            <select id="meals-per-day" class="w-full px-4 py-3 border border-primary-gray-200 rounded-xl focus:ring-2 focus:ring-primary-red focus:border-transparent transition-all duration-200">
                                <option value="3">3 meals</option>
                                <option value="4">4 meals</option>
                                <option value="5">5 meals</option>
                                <option value="6">6 meals</option>
                            </select>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-primary-gray-700 mb-2">
                                <i class="fas fa-clock mr-2 text-purple-600"></i>Prep Time Limit
                            </label>
                            <select id="prep-time" class="w-full px-4 py-3 border border-primary-gray-200 rounded-xl focus:ring-2 focus:ring-primary-red focus:border-transparent transition-all duration-200">
                                <option value="15">15 minutes</option>
                                <option value="30">30 minutes</option>
                                <option value="45">45 minutes</option>
                                <option value="60">1 hour</option>
                                <option value="90">1.5 hours</option>
                            </select>
                        </div>
                    </div>
                    
                    <div>
                        <label class="block text-sm font-medium text-primary-gray-700 mb-2">
                            <i class="fas fa-ban mr-2 text-orange-600"></i>Dietary Restrictions
                        </label>
                        <div class="flex flex-wrap gap-3">
                            <label class="flex items-center">
                                <input type="checkbox" value="vegetarian" class="mr-2 rounded border-primary-gray-300">
                                <span class="text-sm">Vegetarian</span>
                            </label>
                            <label class="flex items-center">
                                <input type="checkbox" value="vegan" class="mr-2 rounded border-primary-gray-300">
                                <span class="text-sm">Vegan</span>
                            </label>
                            <label class="flex items-center">
                                <input type="checkbox" value="dairy-free" class="mr-2 rounded border-primary-gray-300">
                                <span class="text-sm">Dairy-Free</span>
                            </label>
                            <label class="flex items-center">
                                <input type="checkbox" value="gluten-free" class="mr-2 rounded border-primary-gray-300">
                                <span class="text-sm">Gluten-Free</span>
                            </label>
                        </div>
                    </div>
                    
                    <button type="submit" class="w-full px-8 py-4 bg-primary-red text-white text-lg font-semibold rounded-xl hover:bg-red-700 transition-colors duration-200">
                        <i class="fas fa-magic mr-3"></i>Generate My Meal Plan
                    </button>
                </form>
                
                <div id="meal-plan-results" class="hidden mt-8">
                    <!-- Results will be populated here -->
                </div>
            </div>
        </div>
    `;
}

function getProteinCalculatorModalContent() {
    return `
        <div class="modal-backdrop fixed inset-0 flex items-center justify-center p-4">
            <div class="modal-content bg-white rounded-3xl p-8 max-w-xl w-full">
                <div class="flex justify-between items-center mb-6">
                    <h2 class="text-3xl font-bold text-primary-gray-900">Protein Calculator</h2>
                    <button onclick="closeModal()" class="w-10 h-10 rounded-full bg-primary-gray-100 hover:bg-primary-gray-200 flex items-center justify-center transition-colors duration-200">
                        <i class="fas fa-times text-primary-gray-600"></i>
                    </button>
                </div>
                
                <form id="protein-calculator-form" class="space-y-6">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label class="block text-sm font-medium text-primary-gray-700 mb-2">
                                <i class="fas fa-weight mr-2 text-primary-blue"></i>Weight
                            </label>
                            <div class="flex">
                                <input type="number" id="weight" min="30" max="500" placeholder="150" 
                                    class="flex-1 px-4 py-3 border border-primary-gray-200 rounded-l-xl focus:ring-2 focus:ring-primary-red focus:border-transparent transition-all duration-200">
                                <select id="weight-unit" class="px-3 py-3 border-l-0 border border-primary-gray-200 rounded-r-xl bg-primary-gray-50">
                                    <option value="lbs">lbs</option>
                                    <option value="kg">kg</option>
                                </select>
                            </div>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-primary-gray-700 mb-2">
                                <i class="fas fa-running mr-2 text-green-600"></i>Activity Level
                            </label>
                            <select id="activity-level" class="w-full px-4 py-3 border border-primary-gray-200 rounded-xl focus:ring-2 focus:ring-primary-red focus:border-transparent transition-all duration-200">
                                <option value="sedentary">Sedentary (little/no exercise)</option>
                                <option value="light">Light (1-3 days/week)</option>
                                <option value="moderate">Moderate (3-5 days/week)</option>
                                <option value="high">High (6-7 days/week)</option>
                                <option value="extreme">Extreme (2x/day, intense)</option>
                            </select>
                        </div>
                    </div>
                    
                    <div>
                        <label class="block text-sm font-medium text-primary-gray-700 mb-2">
                            <i class="fas fa-target mr-2 text-primary-red"></i>Fitness Goal
                        </label>
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                            <label class="flex items-center p-4 border border-primary-gray-200 rounded-xl hover:border-primary-red cursor-pointer transition-colors duration-200">
                                <input type="radio" name="fitness-goal" value="maintain" class="mr-3">
                                <div>
                                    <div class="font-medium">Maintain</div>
                                    <div class="text-sm text-primary-gray-600">Keep current weight</div>
                                </div>
                            </label>
                            <label class="flex items-center p-4 border border-primary-gray-200 rounded-xl hover:border-primary-red cursor-pointer transition-colors duration-200">
                                <input type="radio" name="fitness-goal" value="lose" class="mr-3">
                                <div>
                                    <div class="font-medium">Lose Weight</div>
                                    <div class="text-sm text-primary-gray-600">Fat loss focus</div>
                                </div>
                            </label>
                            <label class="flex items-center p-4 border border-primary-gray-200 rounded-xl hover:border-primary-red cursor-pointer transition-colors duration-200">
                                <input type="radio" name="fitness-goal" value="gain" class="mr-3">
                                <div>
                                    <div class="font-medium">Build Muscle</div>
                                    <div class="text-sm text-primary-gray-600">Muscle gain focus</div>
                                </div>
                            </label>
                        </div>
                    </div>
                    
                    <button type="submit" class="w-full px-8 py-4 bg-primary-blue text-white text-lg font-semibold rounded-xl hover:bg-blue-700 transition-colors duration-200">
                        <i class="fas fa-calculator mr-3"></i>Calculate My Protein Needs
                    </button>
                </form>
                
                <div id="protein-results" class="hidden mt-8">
                    <!-- Results will be populated here -->
                </div>
            </div>
        </div>
    `;
}

function getGroceryGeneratorModalContent() {
    return `
        <div class="modal-backdrop fixed inset-0 flex items-center justify-center p-4">
            <div class="modal-content bg-white rounded-3xl p-8 max-w-2xl w-full max-h-screen overflow-y-auto">
                <div class="flex justify-between items-center mb-6">
                    <h2 class="text-3xl font-bold text-primary-gray-900">Grocery List Generator</h2>
                    <button onclick="closeModal()" class="w-10 h-10 rounded-full bg-primary-gray-100 hover:bg-primary-gray-200 flex items-center justify-center transition-colors duration-200">
                        <i class="fas fa-times text-primary-gray-600"></i>
                    </button>
                </div>
                
                <div class="space-y-6">
                    <p class="text-primary-gray-600">Select meals to generate your grocery list:</p>
                    
                    <div class="grid grid-cols-1 gap-4" id="meal-selection">
                        <!-- Meal selection will be populated here -->
                    </div>
                    
                    <div class="flex gap-4">
                        <button onclick="generateGroceryList()" class="flex-1 px-6 py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition-colors duration-200">
                            <i class="fas fa-list mr-2"></i>Generate List
                        </button>
                        <button onclick="exportToCSV()" class="px-6 py-3 bg-primary-gray-600 text-white font-semibold rounded-xl hover:bg-primary-gray-700 transition-colors duration-200">
                            <i class="fas fa-download mr-2"></i>Export CSV
                        </button>
                    </div>
                    
                    <div id="grocery-list-results" class="hidden">
                        <!-- Results will be populated here -->
                    </div>
                </div>
            </div>
        </div>
    `;
}

function getMealPrepSchedulerModalContent() {
    return `
        <div class="modal-backdrop fixed inset-0 flex items-center justify-center p-4">
            <div class="modal-content bg-white rounded-3xl p-8 max-w-2xl w-full">
                <div class="flex justify-between items-center mb-6">
                    <h2 class="text-3xl font-bold text-primary-gray-900">Meal Prep Scheduler</h2>
                    <button onclick="closeModal()" class="w-10 h-10 rounded-full bg-primary-gray-100 hover:bg-primary-gray-200 flex items-center justify-center transition-colors duration-200">
                        <i class="fas fa-times text-primary-gray-600"></i>
                    </button>
                </div>
                
                <form id="meal-prep-form" class="space-y-6">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label class="block text-sm font-medium text-primary-gray-700 mb-2">
                                <i class="fas fa-calendar mr-2 text-purple-600"></i>Prep Day
                            </label>
                            <select id="prep-day" class="w-full px-4 py-3 border border-primary-gray-200 rounded-xl focus:ring-2 focus:ring-primary-red focus:border-transparent transition-all duration-200">
                                <option value="sunday">Sunday</option>
                                <option value="saturday">Saturday</option>
                                <option value="both">Both Weekend Days</option>
                            </select>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-primary-gray-700 mb-2">
                                <i class="fas fa-clock mr-2 text-primary-blue"></i>Available Time
                            </label>
                            <select id="prep-time-available" class="w-full px-4 py-3 border border-primary-gray-200 rounded-xl focus:ring-2 focus:ring-primary-red focus:border-transparent transition-all duration-200">
                                <option value="2">2 hours</option>
                                <option value="3">3 hours</option>
                                <option value="4">4 hours</option>
                                <option value="6">6+ hours</option>
                            </select>
                        </div>
                    </div>
                    
                    <div>
                        <label class="block text-sm font-medium text-primary-gray-700 mb-2">
                            <i class="fas fa-utensils mr-2 text-primary-red"></i>Meals to Prep
                        </label>
                        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
                            <label class="flex items-center">
                                <input type="checkbox" value="breakfast" class="mr-2 rounded border-primary-gray-300">
                                <span class="text-sm">Breakfast</span>
                            </label>
                            <label class="flex items-center">
                                <input type="checkbox" value="lunch" class="mr-2 rounded border-primary-gray-300">
                                <span class="text-sm">Lunch</span>
                            </label>
                            <label class="flex items-center">
                                <input type="checkbox" value="dinner" class="mr-2 rounded border-primary-gray-300">
                                <span class="text-sm">Dinner</span>
                            </label>
                            <label class="flex items-center">
                                <input type="checkbox" value="snacks" class="mr-2 rounded border-primary-gray-300">
                                <span class="text-sm">Snacks</span>
                            </label>
                        </div>
                    </div>
                    
                    <button type="submit" class="w-full px-8 py-4 bg-purple-600 text-white text-lg font-semibold rounded-xl hover:bg-purple-700 transition-colors duration-200">
                        <i class="fas fa-calendar-check mr-3"></i>Create Prep Schedule
                    </button>
                </form>
                
                <div id="prep-schedule-results" class="hidden mt-8">
                    <!-- Results will be populated here -->
                </div>
            </div>
        </div>
    `;
}

// Modal Functionality Initialization
function initializeModalFunctionality(modalType) {
    switch (modalType) {
        case 'meal-planner-modal':
            initializeMealPlannerForm();
            break;
        case 'protein-calculator-modal':
            initializeProteinCalculatorForm();
            break;
        case 'grocery-generator-modal':
            initializeGroceryGeneratorForm();
            break;
        case 'meal-prep-scheduler-modal':
            initializeMealPrepSchedulerForm();
            break;
    }
}

// Meal Planner Form
function initializeMealPlannerForm() {
    const form = document.getElementById('meal-planner-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            generateMealPlan();
        });
    }
}

function generateMealPlan() {
    const budget = document.getElementById('budget').value;
    const proteinGoal = document.getElementById('protein-goal').value;
    const mealsPerDay = document.getElementById('meals-per-day').value;
    const prepTime = document.getElementById('prep-time').value;
    
    const restrictions = Array.from(document.querySelectorAll('#meal-planner-form input[type="checkbox"]:checked'))
        .map(cb => cb.value);
    
    // Show loading state
    const button = document.querySelector('#meal-planner-form button[type="submit"]');
    button.classList.add('btn-loading');
    
    // Simulate AI generation
    setTimeout(() => {
        displayMealPlan({
            budget,
            proteinGoal,
            mealsPerDay,
            prepTime,
            restrictions
        });
        button.classList.remove('btn-loading');
    }, 3000);
}

function displayMealPlan(params) {
    const resultsContainer = document.getElementById('meal-plan-results');
    
    const sampleMealPlan = [
        { day: 'Monday', breakfast: 'Protein Pancakes (35g protein)', lunch: 'Chicken & Quinoa Bowl (40g protein)', dinner: 'Salmon & Sweet Potato (38g protein)' },
        { day: 'Tuesday', breakfast: 'Greek Yogurt Parfait (25g protein)', lunch: 'Turkey & Avocado Wrap (30g protein)', dinner: 'Beef Stir-fry (45g protein)' },
        { day: 'Wednesday', breakfast: 'Scrambled Eggs & Toast (28g protein)', lunch: 'Tuna Salad (32g protein)', dinner: 'Chicken Curry (42g protein)' },
        // ... more days
    ];
    
    resultsContainer.innerHTML = `
        <div class="bg-gradient-to-br from-primary-red/5 to-primary-blue/5 rounded-2xl p-6 border border-primary-red/10">
            <h3 class="text-2xl font-bold text-primary-gray-900 mb-4">
                <i class="fas fa-magic text-primary-red mr-2"></i>Your Personalized Meal Plan
            </h3>
            
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                <div class="bg-white rounded-xl p-4 border border-primary-gray-200">
                    <div class="text-sm text-primary-gray-600">Weekly Budget</div>
                    <div class="text-2xl font-bold text-green-600">$${params.budget}</div>
                </div>
                <div class="bg-white rounded-xl p-4 border border-primary-gray-200">
                    <div class="text-sm text-primary-gray-600">Daily Protein</div>
                    <div class="text-2xl font-bold text-primary-blue">${params.proteinGoal}g</div>
                </div>
                <div class="bg-white rounded-xl p-4 border border-primary-gray-200">
                    <div class="text-sm text-primary-gray-600">Meals per Day</div>
                    <div class="text-2xl font-bold text-primary-red">${params.mealsPerDay}</div>
                </div>
            </div>
            
            <div class="space-y-4">
                ${sampleMealPlan.map(day => `
                    <div class="bg-white rounded-xl p-4 border border-primary-gray-200">
                        <h4 class="font-semibold text-primary-gray-900 mb-2">${day.day}</h4>
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm">
                            <div><strong>Breakfast:</strong> ${day.breakfast}</div>
                            <div><strong>Lunch:</strong> ${day.lunch}</div>
                            <div><strong>Dinner:</strong> ${day.dinner}</div>
                        </div>
                    </div>
                `).join('')}
            </div>
            
            <div class="flex gap-4 mt-6">
                <button onclick="downloadMealPlan()" class="flex-1 px-6 py-3 bg-primary-blue text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors duration-200">
                    <i class="fas fa-download mr-2"></i>Download PDF
                </button>
                <button onclick="generateGroceryListFromPlan()" class="flex-1 px-6 py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition-colors duration-200">
                    <i class="fas fa-shopping-cart mr-2"></i>Generate Grocery List
                </button>
            </div>
        </div>
    `;
    
    resultsContainer.classList.remove('hidden');
}

// Protein Calculator Form
function initializeProteinCalculatorForm() {
    const form = document.getElementById('protein-calculator-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            calculateProteinNeeds();
        });
    }
}

function calculateProteinNeeds() {
    const weight = parseFloat(document.getElementById('weight').value);
    const weightUnit = document.getElementById('weight-unit').value;
    const activityLevel = document.getElementById('activity-level').value;
    const fitnessGoal = document.querySelector('input[name="fitness-goal"]:checked')?.value;
    
    if (!weight || !fitnessGoal) {
        showNotification('error', 'Please fill in all fields');
        return;
    }
    
    // Convert to kg if needed
    const weightInKg = weightUnit === 'lbs' ? weight * 0.453592 : weight;
    
    // Calculate protein needs based on activity and goals
    let proteinMultiplier = 1.2; // Base for sedentary
    
    switch (activityLevel) {
        case 'light': proteinMultiplier = 1.4; break;
        case 'moderate': proteinMultiplier = 1.6; break;
        case 'high': proteinMultiplier = 1.8; break;
        case 'extreme': proteinMultiplier = 2.0; break;
    }
    
    // Adjust for fitness goals
    switch (fitnessGoal) {
        case 'lose': proteinMultiplier *= 1.1; break;
        case 'gain': proteinMultiplier *= 1.3; break;
    }
    
    const dailyProtein = Math.round(weightInKg * proteinMultiplier);
    const proteinPerMeal = Math.round(dailyProtein / 3);
    
    displayProteinResults({
        dailyProtein,
        proteinPerMeal,
        weightInKg,
        activityLevel,
        fitnessGoal
    });
}

function displayProteinResults(results) {
    const resultsContainer = document.getElementById('protein-results');
    
    resultsContainer.innerHTML = `
        <div class="bg-gradient-to-br from-primary-blue/5 to-primary-red/5 rounded-2xl p-6 border border-primary-blue/10">
            <h3 class="text-2xl font-bold text-primary-gray-900 mb-6">
                <i class="fas fa-chart-line text-primary-blue mr-2"></i>Your Protein Requirements
            </h3>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="bg-white rounded-xl p-6 border border-primary-gray-200 text-center">
                    <div class="text-4xl font-bold text-primary-blue mb-2">${results.dailyProtein}g</div>
                    <div class="text-primary-gray-600">Daily Protein Target</div>
                </div>
                
                <div class="bg-white rounded-xl p-6 border border-primary-gray-200 text-center">
                    <div class="text-4xl font-bold text-primary-red mb-2">${results.proteinPerMeal}g</div>
                    <div class="text-primary-gray-600">Per Meal Average</div>
                </div>
            </div>
            
            <div class="mt-6 p-4 bg-primary-gray-50 rounded-xl">
                <h4 class="font-semibold text-primary-gray-900 mb-3">Recommendations:</h4>
                <ul class="space-y-2 text-sm text-primary-gray-700">
                    <li><i class="fas fa-check text-green-600 mr-2"></i>Spread protein intake evenly throughout the day</li>
                    <li><i class="fas fa-check text-green-600 mr-2"></i>Include protein within 30 minutes post-workout</li>
                    <li><i class="fas fa-check text-green-600 mr-2"></i>Choose complete proteins when possible</li>
                    <li><i class="fas fa-check text-green-600 mr-2"></i>Stay hydrated to support protein synthesis</li>
                </ul>
            </div>
            
            <button onclick="saveBenchmark()" class="w-full mt-6 px-6 py-3 bg-primary-blue text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors duration-200">
                <i class="fas fa-bookmark mr-2"></i>Save My Protein Goal
            </button>
        </div>
    `;
    
    resultsContainer.classList.remove('hidden');
}

// Grocery Generator Functions
function initializeGroceryGeneratorForm() {
    loadSampleMeals();
}

function loadSampleMeals() {
    const mealSelection = document.getElementById('meal-selection');
    
    const sampleMeals = [
        { id: 1, name: 'High-Protein Chicken Bowl', protein: '45g', servings: 4, selected: true },
        { id: 2, name: 'Greek Yogurt Parfait', protein: '25g', servings: 2, selected: false },
        { id: 3, name: 'Salmon & Quinoa', protein: '38g', servings: 3, selected: true },
        { id: 4, name: 'Protein Smoothie Bowl', protein: '30g', servings: 2, selected: false },
        { id: 5, name: 'Turkey Meatballs', protein: '35g', servings: 4, selected: true }
    ];
    
    mealSelection.innerHTML = sampleMeals.map(meal => `
        <label class="flex items-center p-4 border border-primary-gray-200 rounded-xl hover:border-green-500 cursor-pointer transition-colors duration-200">
            <input type="checkbox" ${meal.selected ? 'checked' : ''} value="${meal.id}" class="mr-4 rounded border-primary-gray-300">
            <div class="flex-1">
                <div class="font-medium text-primary-gray-900">${meal.name}</div>
                <div class="text-sm text-primary-gray-600">${meal.protein} protein • ${meal.servings} servings</div>
            </div>
        </label>
    `).join('');
}

function generateGroceryList() {
    const selectedMeals = Array.from(document.querySelectorAll('#meal-selection input:checked'))
        .map(cb => parseInt(cb.value));
    
    if (selectedMeals.length === 0) {
        showNotification('error', 'Please select at least one meal');
        return;
    }
    
    const groceryItems = [
        { category: 'Proteins', items: ['Chicken breast (2 lbs)', 'Salmon fillets (1 lb)', 'Ground turkey (1 lb)', 'Greek yogurt (32 oz)'] },
        { category: 'Grains', items: ['Quinoa (1 lb)', 'Brown rice (2 lbs)', 'Oats (18 oz)'] },
        { category: 'Vegetables', items: ['Broccoli (2 lbs)', 'Sweet potatoes (3 lbs)', 'Spinach (5 oz bag)', 'Bell peppers (4 count)'] },
        { category: 'Fruits', items: ['Bananas (6 count)', 'Berries (2 cups)', 'Apples (4 count)'] },
        { category: 'Pantry', items: ['Olive oil', 'Protein powder', 'Almond butter', 'Nuts & seeds mix'] }
    ];
    
    const resultsContainer = document.getElementById('grocery-list-results');
    
    resultsContainer.innerHTML = `
        <div class="bg-gradient-to-br from-green-500/5 to-primary-blue/5 rounded-2xl p-6 border border-green-500/10">
            <h3 class="text-2xl font-bold text-primary-gray-900 mb-4">
                <i class="fas fa-list text-green-600 mr-2"></i>Your Grocery List
            </h3>
            
            ${groceryItems.map(category => `
                <div class="mb-6">
                    <h4 class="font-semibold text-primary-gray-900 mb-3 pb-2 border-b border-primary-gray-200">${category.category}</h4>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
                        ${category.items.map(item => `
                            <label class="flex items-center">
                                <input type="checkbox" checked class="mr-2 rounded border-primary-gray-300">
                                <span class="text-sm">${item}</span>
                            </label>
                        `).join('')}
                    </div>
                </div>
            `).join('')}
            
            <div class="pt-4 border-t border-primary-gray-200">
                <div class="text-lg font-semibold text-primary-gray-900 mb-2">
                    Estimated Total: $75-95
                </div>
                <div class="text-sm text-primary-gray-600">
                    Prices may vary by location and store
                </div>
            </div>
        </div>
    `;
    
    resultsContainer.classList.remove('hidden');
}

// Meal Prep Scheduler
function initializeMealPrepSchedulerForm() {
    const form = document.getElementById('meal-prep-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            generatePrepSchedule();
        });
    }
}

function generatePrepSchedule() {
    const prepDay = document.getElementById('prep-day').value;
    const prepTime = document.getElementById('prep-time-available').value;
    const mealsToPrep = Array.from(document.querySelectorAll('#meal-prep-form input[type="checkbox"]:checked'))
        .map(cb => cb.value);
    
    if (mealsToPrep.length === 0) {
        showNotification('error', 'Please select at least one meal type to prep');
        return;
    }
    
    displayPrepSchedule({ prepDay, prepTime, mealsToPrep });
}

function displayPrepSchedule(params) {
    const resultsContainer = document.getElementById('prep-schedule-results');
    
    const schedule = [
        { time: '9:00 AM', task: 'Start prep - gather all ingredients', duration: '15 min' },
        { time: '9:15 AM', task: 'Prep vegetables (wash, chop, portion)', duration: '30 min' },
        { time: '9:45 AM', task: 'Cook grains (rice, quinoa) in bulk', duration: '45 min' },
        { time: '10:30 AM', task: 'Prepare proteins (season, cook)', duration: '60 min' },
        { time: '11:30 AM', task: 'Portion and package meals', duration: '30 min' },
        { time: '12:00 PM', task: 'Clean up and store', duration: '15 min' }
    ];
    
    resultsContainer.innerHTML = `
        <div class="bg-gradient-to-br from-purple-500/5 to-primary-red/5 rounded-2xl p-6 border border-purple-500/10">
            <h3 class="text-2xl font-bold text-primary-gray-900 mb-4">
                <i class="fas fa-calendar-check text-purple-600 mr-2"></i>Your Prep Schedule
            </h3>
            
            <div class="mb-6 p-4 bg-white rounded-xl border border-primary-gray-200">
                <h4 class="font-semibold text-primary-gray-900 mb-2">Schedule Overview</h4>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div><strong>Prep Day:</strong> ${params.prepDay}</div>
                    <div><strong>Time Needed:</strong> ${params.prepTime} hours</div>
                    <div><strong>Meals:</strong> ${params.mealsToPrep.join(', ')}</div>
                </div>
            </div>
            
            <div class="space-y-3">
                ${schedule.map(item => `
                    <div class="flex items-center p-3 bg-white rounded-xl border border-primary-gray-200">
                        <div class="w-20 text-sm font-medium text-primary-blue">${item.time}</div>
                        <div class="flex-1 text-sm text-primary-gray-900">${item.task}</div>
                        <div class="text-xs text-primary-gray-500 bg-primary-gray-100 px-2 py-1 rounded">${item.duration}</div>
                    </div>
                `).join('')}
            </div>
            
            <div class="mt-6 p-4 bg-primary-gray-50 rounded-xl">
                <h4 class="font-semibold text-primary-gray-900 mb-2">Pro Tips:</h4>
                <ul class="space-y-1 text-sm text-primary-gray-700">
                    <li><i class="fas fa-lightbulb text-yellow-500 mr-2"></i>Prep ingredients the night before</li>
                    <li><i class="fas fa-lightbulb text-yellow-500 mr-2"></i>Use multiple cooking methods simultaneously</li>
                    <li><i class="fas fa-lightbulb text-yellow-500 mr-2"></i>Label containers with dates and contents</li>
                </ul>
            </div>
            
            <button onclick="downloadSchedule()" class="w-full mt-6 px-6 py-3 bg-purple-600 text-white font-semibold rounded-xl hover:bg-purple-700 transition-colors duration-200">
                <i class="fas fa-download mr-2"></i>Download Schedule
            </button>
        </div>
    `;
    
    resultsContainer.classList.remove('hidden');
}

// Utility Functions
function performSearch(query) {
    if (!query.trim()) return;
    
    showNotification('info', `Searching for "${query}"...`);
    
    // Simulate search - in real app, this would navigate or filter results
    setTimeout(() => {
        showNotification('success', `Found recipes for "${query}"`);
    }, 1500);
}

function showSearchSuggestions(query) {
    // Auto-complete functionality would go here
    console.log('Search suggestions for:', query);
}

function showNotification(type, message) {
    const notification = document.createElement('div');
    notification.className = `toast fixed top-4 right-4 z-50 px-6 py-4 rounded-xl shadow-medium text-white max-w-sm ${
        type === 'success' ? 'state-success' :
        type === 'error' ? 'state-error' :
        type === 'warning' ? 'state-warning' :
        'bg-primary-blue'
    }`;
    
    notification.innerHTML = `
        <div class="flex items-center">
            <i class="fas ${
                type === 'success' ? 'fa-check-circle' :
                type === 'error' ? 'fa-exclamation-circle' :
                type === 'warning' ? 'fa-exclamation-triangle' :
                'fa-info-circle'
            } mr-3"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => notification.classList.add('show'), 100);
    
    // Animate out after 4 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in-up');
            }
        });
    }, observerOptions);
    
    // Observe sections for scroll animations
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
}

function loadUserPreferences() {
    // Load user preferences from localStorage
    const preferences = localStorage.getItem('proteinPackedPlatePrefs');
    if (preferences) {
        AppState.userPreferences = JSON.parse(preferences);
    }
}

function saveUserPreferences() {
    localStorage.setItem('proteinPackedPlatePrefs', JSON.stringify(AppState.userPreferences));
}

function loadInitialContent() {
    // Load any initial content or data
    console.log('App initialized successfully');
}

// Export/Download Functions
function exportToCSV() {
    const groceryItems = [];
    document.querySelectorAll('#grocery-list-results input:checked').forEach(checkbox => {
        groceryItems.push(checkbox.parentElement.textContent.trim());
    });
    
    const csvContent = "data:text/csv;charset=utf-8," 
        + "Item,Category\n"
        + groceryItems.map(item => `"${item}","Grocery"`).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "grocery_list.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showNotification('success', 'Grocery list exported successfully!');
}

function downloadMealPlan() {
    showNotification('info', 'Generating PDF meal plan...');
    setTimeout(() => {
        showNotification('success', 'Meal plan PDF downloaded!');
    }, 2000);
}

function downloadSchedule() {
    showNotification('info', 'Generating prep schedule...');
    setTimeout(() => {
        showNotification('success', 'Prep schedule downloaded!');
    }, 1500);
}

function generateGroceryListFromPlan() {
    closeModal();
    setTimeout(() => openGroceryGenerator(), 500);
}

function saveBenchmark() {
    AppState.nutritionGoals.protein = document.getElementById('protein-results').querySelector('.text-4xl').textContent;
    saveUserPreferences();
    showNotification('success', 'Protein goal saved to your profile!');
}