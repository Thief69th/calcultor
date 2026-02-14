// Calculator Functions and Modal Management

// Search functionality
document.getElementById('searchInput').addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    const cards = document.querySelectorAll('.calculator-card');
    
    cards.forEach(card => {
        const title = card.querySelector('.calculator-title').textContent.toLowerCase();
        const desc = card.querySelector('.calculator-desc').textContent.toLowerCase();
        
        if (title.includes(searchTerm) || desc.includes(searchTerm)) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
});

// Back to top button
window.onscroll = function() {
    const backToTop = document.getElementById('backToTop');
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        backToTop.style.display = 'flex';
    } else {
        backToTop.style.display = 'none';
    }
};

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Modal functions
function openCalculator(type) {
    const modal = document.getElementById('calculatorModal');
    const modalBody = document.getElementById('modalBody');
    const modalTitle = document.getElementById('modalTitle');
    
    modal.style.display = 'block';
    
    // Load calculator content based on type
    const calculatorContent = getCalculatorContent(type);
    modalTitle.textContent = calculatorContent.title;
    modalBody.innerHTML = calculatorContent.html;
}

function closeModal() {
    document.getElementById('calculatorModal').style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('calculatorModal');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// Get calculator content
function getCalculatorContent(type) {
    const calculators = {
        'cgpa': {
            title: 'CGPA Calculator',
            html: `
                <div class="input-group">
                    <label>Number of Semesters</label>
                    <input type="number" id="numSemesters" min="1" max="12" value="4" onchange="generateSemesterInputs()">
                </div>
                <div id="semesterInputs"></div>
                <button class="btn" onclick="calculateCGPA()">Calculate CGPA</button>
                <div id="cgpaResult" class="result-box"></div>
                <script>
                    generateSemesterInputs();
                    function generateSemesterInputs() {
                        const num = document.getElementById('numSemesters').value;
                        let html = '';
                        for(let i = 1; i <= num; i++) {
                            html += \`
                                <div class="input-row">
                                    <div class="input-group">
                                        <label>Semester \${i} SGPA</label>
                                        <input type="number" id="sgpa\${i}" step="0.01" min="0" max="10" placeholder="Enter SGPA">
                                    </div>
                                    <div class="input-group">
                                        <label>Credits</label>
                                        <input type="number" id="credits\${i}" min="1" placeholder="Enter credits">
                                    </div>
                                </div>
                            \`;
                        }
                        document.getElementById('semesterInputs').innerHTML = html;
                    }
                </script>
            `
        },
        'sgpa': {
            title: 'SGPA Calculator',
            html: `
                <div class="input-group">
                    <label>Number of Subjects</label>
                    <input type="number" id="numSubjects" min="1" max="15" value="6" onchange="generateSubjectInputs()">
                </div>
                <div id="subjectInputs"></div>
                <button class="btn" onclick="calculateSGPA()">Calculate SGPA</button>
                <div id="sgpaResult" class="result-box"></div>
                <script>
                    generateSubjectInputs();
                    function generateSubjectInputs() {
                        const num = document.getElementById('numSubjects').value;
                        let html = '';
                        for(let i = 1; i <= num; i++) {
                            html += \`
                                <div class="input-row">
                                    <div class="input-group">
                                        <label>Subject \${i} Grade Point</label>
                                        <input type="number" id="grade\${i}" step="0.1" min="0" max="10" placeholder="Grade (0-10)">
                                    </div>
                                    <div class="input-group">
                                        <label>Credits</label>
                                        <input type="number" id="subCredits\${i}" min="1" placeholder="Credits">
                                    </div>
                                </div>
                            \`;
                        }
                        document.getElementById('subjectInputs').innerHTML = html;
                    }
                </script>
            `
        },
        'cgpa-to-percentage': {
            title: 'CGPA to Percentage Converter',
            html: `
                <div class="input-group">
                    <label>Enter CGPA (0-10 scale)</label>
                    <input type="number" id="cgpaInput" step="0.01" min="0" max="10" placeholder="Enter CGPA">
                </div>
                <div class="input-group">
                    <label>Conversion Method</label>
                    <select id="conversionMethod">
                        <option value="9.5">Multiply by 9.5 (Common)</option>
                        <option value="10">Multiply by 10</option>
                        <option value="9">Multiply by 9</option>
                    </select>
                </div>
                <button class="btn" onclick="convertCGPAToPercentage()">Convert to Percentage</button>
                <div id="conversionResult" class="result-box"></div>
            `
        },
        'percentage-to-cgpa': {
            title: 'Percentage to CGPA Converter',
            html: `
                <div class="input-group">
                    <label>Enter Percentage (%)</label>
                    <input type="number" id="percentageInput" step="0.01" min="0" max="100" placeholder="Enter Percentage">
                </div>
                <div class="input-group">
                    <label>Conversion Method</label>
                    <select id="conversionMethodP">
                        <option value="9.5">Divide by 9.5 (Common)</option>
                        <option value="10">Divide by 10</option>
                        <option value="9">Divide by 9</option>
                    </select>
                </div>
                <button class="btn" onclick="convertPercentageToCGPA()">Convert to CGPA</button>
                <div id="conversionResultP" class="result-box"></div>
            `
        },
        'marks-percentage': {
            title: 'Marks Percentage Calculator (6 Subjects)',
            html: `
                <div class="input-group">
                    <label>Maximum Marks per Subject</label>
                    <input type="number" id="maxMarks" value="100" min="1">
                </div>
                ${[1,2,3,4,5,6].map(i => `
                    <div class="input-group">
                        <label>Subject ${i} Marks</label>
                        <input type="number" id="subject${i}" min="0" placeholder="Enter marks">
                    </div>
                `).join('')}
                <button class="btn" onclick="calculateMarksPercentage()">Calculate Percentage</button>
                <div id="marksResult" class="result-box"></div>
            `
        },
        'attendance': {
            title: 'Attendance Percentage Calculator',
            html: `
                <div class="input-group">
                    <label>Total Classes Held</label>
                    <input type="number" id="totalClasses" min="1" placeholder="Total classes">
                </div>
                <div class="input-group">
                    <label>Classes Attended</label>
                    <input type="number" id="attendedClasses" min="0" placeholder="Classes attended">
                </div>
                <button class="btn" onclick="calculateAttendance()">Calculate Attendance</button>
                <div id="attendanceResult" class="result-box"></div>
            `
        },
        'cgpa-from-sgpa': {
            title: 'Calculate CGPA from SGPA',
            html: `
                <p style="margin-bottom: 20px; color: #64748b;">This calculator converts multiple SGPA values to CGPA</p>
                <div class="input-group">
                    <label>Number of Semesters</label>
                    <input type="number" id="numSemCGPA" min="1" max="12" value="4" onchange="generateSGPAInputs()">
                </div>
                <div id="sgpaInputsContainer"></div>
                <button class="btn" onclick="calculateCGPAFromSGPA()">Calculate CGPA</button>
                <div id="cgpaFromSgpaResult" class="result-box"></div>
                <script>
                    generateSGPAInputs();
                    function generateSGPAInputs() {
                        const num = document.getElementById('numSemCGPA').value;
                        let html = '';
                        for(let i = 1; i <= num; i++) {
                            html += \`
                                <div class="input-group">
                                    <label>Semester \${i} SGPA</label>
                                    <input type="number" id="sgpaVal\${i}" step="0.01" min="0" max="10" placeholder="Enter SGPA">
                                </div>
                            \`;
                        }
                        document.getElementById('sgpaInputsContainer').innerHTML = html;
                    }
                </script>
            `
        },
        'valency': {
            title: 'Valency Calculator (Chemistry)',
            html: `
                <div class="input-group">
                    <label>Select Element</label>
                    <select id="elementSelect">
                        <option value="">-- Select Element --</option>
                        <option value="H:1">Hydrogen (H)</option>
                        <option value="He:0">Helium (He)</option>
                        <option value="Li:1">Lithium (Li)</option>
                        <option value="Be:2">Beryllium (Be)</option>
                        <option value="C:4">Carbon (C)</option>
                        <option value="N:3">Nitrogen (N)</option>
                        <option value="O:2">Oxygen (O)</option>
                        <option value="F:1">Fluorine (F)</option>
                        <option value="Na:1">Sodium (Na)</option>
                        <option value="Mg:2">Magnesium (Mg)</option>
                        <option value="Al:3">Aluminum (Al)</option>
                        <option value="Si:4">Silicon (Si)</option>
                        <option value="P:3,5">Phosphorus (P)</option>
                        <option value="S:2,4,6">Sulfur (S)</option>
                        <option value="Cl:1">Chlorine (Cl)</option>
                        <option value="K:1">Potassium (K)</option>
                        <option value="Ca:2">Calcium (Ca)</option>
                        <option value="Fe:2,3">Iron (Fe)</option>
                        <option value="Cu:1,2">Copper (Cu)</option>
                        <option value="Zn:2">Zinc (Zn)</option>
                    </select>
                </div>
                <button class="btn" onclick="showValency()">Show Valency</button>
                <div id="valencyResult" class="result-box"></div>
            `
        },
        'probability': {
            title: 'Probability Calculator (Win/Loss)',
            html: `
                <div class="input-group">
                    <label>Total Number of Outcomes</label>
                    <input type="number" id="totalOutcomes" min="1" placeholder="Total outcomes">
                </div>
                <div class="input-group">
                    <label>Favorable Outcomes (Win)</label>
                    <input type="number" id="favorableOutcomes" min="0" placeholder="Favorable outcomes">
                </div>
                <button class="btn" onclick="calculateProbability()">Calculate Probability</button>
                <div id="probabilityResult" class="result-box"></div>
            `
        },
        'mental-age': {
            title: 'Mental Age Calculator',
            html: `
                <div class="input-group">
                    <label>Your Actual Age (Years)</label>
                    <input type="number" id="actualAge" min="1" max="120" placeholder="Enter age">
                </div>
                <div class="input-group">
                    <label>IQ Score</label>
                    <input type="number" id="iqScore" min="40" max="200" placeholder="Enter IQ score">
                </div>
                <button class="btn" onclick="calculateMentalAge()">Calculate Mental Age</button>
                <div id="mentalAgeResult" class="result-box"></div>
            `
        },
        '8th-pay': {
            title: '8th Pay Commission Salary Calculator',
            html: `
                <div class="input-group">
                    <label>Current Basic Pay (7th CPC)</label>
                    <input type="number" id="basicPay8th" min="1" placeholder="Enter basic pay">
                </div>
                <div class="input-group">
                    <label>Expected Fitment Factor</label>
                    <select id="fitmentFactor">
                        <option value="2.86">2.86 (Proposed)</option>
                        <option value="2.57">2.57 (Conservative)</option>
                        <option value="3.0">3.0 (Optimistic)</option>
                    </select>
                </div>
                <button class="btn" onclick="calculate8thPay()">Calculate 8th CPC Salary</button>
                <div id="pay8thResult" class="result-box"></div>
            `
        },
        '7th-pay-matrix': {
            title: '7th Pay Commission Matrix Calculator',
            html: `
                <div class="input-group">
                    <label>Pay Level</label>
                    <input type="number" id="payLevel" min="1" max="18" placeholder="Enter pay level (1-18)">
                </div>
                <div class="input-group">
                    <label>Basic Pay</label>
                    <input type="number" id="basicPay7th" min="1" placeholder="Enter basic pay">
                </div>
                <div class="input-group">
                    <label>DA % (Current)</label>
                    <input type="number" id="daPercent" value="50" step="0.1" placeholder="DA percentage">
                </div>
                <button class="btn" onclick="calculate7thPay()">Calculate Total Salary</button>
                <div id="pay7thResult" class="result-box"></div>
            `
        },
        'salary-hike': {
            title: 'Salary Hike/Increment Calculator',
            html: `
                <div class="input-group">
                    <label>Current Salary (Annual/Monthly)</label>
                    <input type="number" id="currentSalary" min="1" placeholder="Enter current salary">
                </div>
                <div class="input-group">
                    <label>Hike Percentage (%)</label>
                    <input type="number" id="hikePercent" step="0.1" min="0" placeholder="Enter hike %">
                </div>
                <button class="btn" onclick="calculateSalaryHike()">Calculate New Salary</button>
                <div id="salaryHikeResult" class="result-box"></div>
            `
        },
        '234b-interest': {
            title: '234B Interest Calculator (Income Tax)',
            html: `
                <div class="input-group">
                    <label>Tax Amount Due (₹)</label>
                    <input type="number" id="taxAmount" min="1" placeholder="Enter tax amount">
                </div>
                <div class="input-group">
                    <label>Number of Months Delayed</label>
                    <input type="number" id="delayMonths" min="1" max="12" placeholder="Months delayed">
                </div>
                <div class="input-group">
                    <label>Interest Rate (%)</label>
                    <input type="number" id="interestRate" value="1" step="0.01" placeholder="Interest rate per month">
                </div>
                <button class="btn" onclick="calculate234B()">Calculate Interest</button>
                <div id="interest234bResult" class="result-box"></div>
            `
        },
        'gold-price': {
            title: 'Gold Price Calculator (with GST)',
            html: `
                <div class="input-group">
                    <label>Gold Rate per Gram (₹)</label>
                    <input type="number" id="goldRate" min="1" placeholder="Enter gold rate">
                </div>
                <div class="input-group">
                    <label>Weight in Grams</label>
                    <input type="number" id="goldWeight" step="0.01" min="0.01" placeholder="Enter weight">
                </div>
                <div class="input-group">
                    <label>Making Charges per Gram (₹)</label>
                    <input type="number" id="makingCharges" step="0.01" min="0" placeholder="Making charges">
                </div>
                <div class="input-group">
                    <label>GST Rate (%)</label>
                    <input type="number" id="gstRate" value="3" step="0.1" placeholder="GST %">
                </div>
                <button class="btn" onclick="calculateGoldPrice()">Calculate Total Price</button>
                <div id="goldPriceResult" class="result-box"></div>
            `
        },
        'ltp': {
            title: 'LTP (Last Traded Price) Calculator',
            html: `
                <div class="input-group">
                    <label>Previous Close Price (₹)</label>
                    <input type="number" id="prevClose" step="0.01" min="0" placeholder="Previous close">
                </div>
                <div class="input-group">
                    <label>Change Amount (₹)</label>
                    <input type="number" id="changeAmount" step="0.01" placeholder="Change (+ or -)">
                </div>
                <button class="btn" onclick="calculateLTP()">Calculate LTP</button>
                <div id="ltpResult" class="result-box"></div>
            `
        },
        'emi': {
            title: 'EMI Calculator (Vehicle)',
            html: `
                <div class="input-group">
                    <label>Vehicle</label>
                    <select id="vehicleType">
                        <option value="alto">Maruti Alto</option>
                        <option value="activa">Honda Activa</option>
                        <option value="access125">Suzuki Access 125</option>
                        <option value="custom">Custom</option>
                    </select>
                </div>
                <div class="input-group">
                    <label>Loan Amount (₹)</label>
                    <input type="number" id="loanAmount" min="1" placeholder="Enter loan amount">
                </div>
                <div class="input-group">
                    <label>Interest Rate (% per annum)</label>
                    <input type="number" id="emiInterestRate" step="0.1" min="0" value="9.5" placeholder="Interest rate">
                </div>
                <div class="input-group">
                    <label>Loan Tenure (Months)</label>
                    <input type="number" id="loanTenure" min="1" max="120" value="36" placeholder="Tenure in months">
                </div>
                <button class="btn" onclick="calculateEMI()">Calculate EMI</button>
                <div id="emiResult" class="result-box"></div>
            `
        },
        '20-4-10-rule': {
            title: '20-4-10 Rule Calculator (Car Finance)',
            html: `
                <p style="margin-bottom: 20px; color: #64748b;">20% down payment, 4-year max loan, 10% max monthly income for EMI</p>
                <div class="input-group">
                    <label>Car Price (₹)</label>
                    <input type="number" id="carPrice" min="1" placeholder="Enter car price">
                </div>
                <div class="input-group">
                    <label>Down Payment (₹)</label>
                    <input type="number" id="downPayment" min="0" placeholder="Down payment">
                </div>
                <div class="input-group">
                    <label>Monthly Income (₹)</label>
                    <input type="number" id="monthlyIncome" min="1" placeholder="Your monthly income">
                </div>
                <div class="input-group">
                    <label>Loan Tenure (Years)</label>
                    <input type="number" id="tenureYears" min="1" max="7" value="4" placeholder="Tenure">
                </div>
                <div class="input-group">
                    <label>Interest Rate (% p.a.)</label>
                    <input type="number" id="ruleInterestRate" step="0.1" value="9" placeholder="Interest rate">
                </div>
                <button class="btn" onclick="calculate2041Rule()">Check 20-4-10 Rule</button>
                <div id="rule2041Result" class="result-box"></div>
            `
        },
        'ac-electricity': {
            title: '1 Ton AC Electricity Bill Calculator',
            html: `
                <div class="input-group">
                    <label>AC Wattage (Watts)</label>
                    <input type="number" id="acWattage" value="1000" min="1" placeholder="AC wattage">
                </div>
                <div class="input-group">
                    <label>Hours Used per Day</label>
                    <input type="number" id="hoursPerDay" min="0" max="24" step="0.5" placeholder="Hours/day">
                </div>
                <div class="input-group">
                    <label>Number of Days</label>
                    <input type="number" id="daysUsed" min="1" value="30" placeholder="Days">
                </div>
                <div class="input-group">
                    <label>Electricity Rate (₹ per unit)</label>
                    <input type="number" id="electricityRate" step="0.01" value="7" placeholder="Rate per unit">
                </div>
                <button class="btn" onclick="calculateACBill()">Calculate Bill</button>
                <div id="acBillResult" class="result-box"></div>
            `
        },
        'numerology': {
            title: 'Name Numerology Calculator',
            html: `
                <div class="input-group">
                    <label>Enter Your Full Name</label>
                    <input type="text" id="fullName" placeholder="Enter your name">
                </div>
                <button class="btn" onclick="calculateNumerology()">Calculate Numerology Number</button>
                <div id="numerologyResult" class="result-box"></div>
            `
        },
        'mulank': {
            title: 'Mulank (मूलांक) Calculator',
            html: `
                <div class="input-group">
                    <label>Date of Birth (DD-MM-YYYY)</label>
                    <input type="date" id="dobMulank" placeholder="Select date">
                </div>
                <button class="btn" onclick="calculateMulank()">Calculate Mulank</button>
                <div id="mulankResult" class="result-box"></div>
            `
        },
        'marriage-astrology': {
            title: 'Marriage Astrology Calculator',
            html: `
                <h3 style="margin-bottom: 15px;">Partner 1</h3>
                <div class="input-row">
                    <div class="input-group">
                        <label>Name</label>
                        <input type="text" id="partner1Name" placeholder="Name">
                    </div>
                    <div class="input-group">
                        <label>Date of Birth</label>
                        <input type="date" id="partner1DOB">
                    </div>
                </div>
                <h3 style="margin: 20px 0 15px 0;">Partner 2</h3>
                <div class="input-row">
                    <div class="input-group">
                        <label>Name</label>
                        <input type="text" id="partner2Name" placeholder="Name">
                    </div>
                    <div class="input-group">
                        <label>Date of Birth</label>
                        <input type="date" id="partner2DOB">
                    </div>
                </div>
                <button class="btn" onclick="calculateMarriageCompatibility()">Check Compatibility</button>
                <div id="marriageResult" class="result-box"></div>
            `
        },
        'age-calculator': {
            title: 'Age Calculator (Years, Months, Days)',
            html: `
                <div class="input-group">
                    <label>Date of Birth</label>
                    <input type="date" id="dobAge">
                </div>
                <div class="input-group">
                    <label>Calculate Age as of Date</label>
                    <input type="date" id="asOfDate">
                </div>
                <button class="btn" onclick="calculateAge()">Calculate Age</button>
                <div id="ageResult" class="result-box"></div>
            `
        },
        'age-from-dob': {
            title: 'Age from Date of Birth',
            html: `
                <div class="input-group">
                    <label>Enter Date of Birth (DD-MM-YYYY)</label>
                    <input type="text" id="dobInput" placeholder="DD-MM-YYYY" pattern="[0-9]{2}-[0-9]{2}-[0-9]{4}">
                </div>
                <button class="btn" onclick="calculateAgeFromDOB()">Calculate Age</button>
                <div id="ageDOBResult" class="result-box"></div>
            `
        },
        'mileage': {
            title: 'Mileage/Average Calculator',
            html: `
                <div class="input-group">
                    <label>Distance Traveled (km)</label>
                    <input type="number" id="distance" step="0.01" min="0" placeholder="Distance in km">
                </div>
                <div class="input-group">
                    <label>Fuel Consumed (liters)</label>
                    <input type="number" id="fuelConsumed" step="0.01" min="0" placeholder="Fuel in liters">
                </div>
                <button class="btn" onclick="calculateMileage()">Calculate Mileage</button>
                <div id="mileageResult" class="result-box"></div>
            `
        },
        'concrete-mix': {
            title: '1-2-4 Concrete Mix Calculator',
            html: `
                <div class="input-group">
                    <label>Volume of Concrete (cubic meters)</label>
                    <input type="number" id="concreteVolume" step="0.01" min="0" placeholder="Volume in m³">
                </div>
                <div class="input-group">
                    <label>Mix Ratio</label>
                    <select id="mixRatio">
                        <option value="1-2-4">1:2:4 (Cement:Sand:Aggregate)</option>
                        <option value="1-1.5-3">1:1.5:3</option>
                        <option value="1-3-6">1:3:6</option>
                    </select>
                </div>
                <button class="btn" onclick="calculateConcreteMix()">Calculate Materials</button>
                <div id="concreteResult" class="result-box"></div>
            `
        },
        'period': {
            title: 'Period Calculator',
            html: `
                <div class="input-group">
                    <label>First Day of Last Period</label>
                    <input type="date" id="lastPeriodDate">
                </div>
                <div class="input-group">
                    <label>Average Cycle Length (days)</label>
                    <input type="number" id="cycleLength" value="28" min="21" max="35">
                </div>
                <button class="btn" onclick="calculatePeriod()">Calculate Next Period</button>
                <div id="periodResult" class="result-box"></div>
            `
        },
        'fat-percentage': {
            title: 'Body Fat Percentage Calculator',
            html: `
                <div class="input-group">
                    <label>Gender</label>
                    <select id="gender">
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                    </select>
                </div>
                <div class="input-group">
                    <label>Age (years)</label>
                    <input type="number" id="ageForFat" min="1" max="120" placeholder="Age">
                </div>
                <div class="input-group">
                    <label>Weight (kg)</label>
                    <input type="number" id="weight" step="0.1" min="1" placeholder="Weight">
                </div>
                <div class="input-group">
                    <label>Height (cm)</label>
                    <input type="number" id="height" step="0.1" min="1" placeholder="Height">
                </div>
                <div class="input-group">
                    <label>Waist Circumference (cm)</label>
                    <input type="number" id="waist" step="0.1" min="1" placeholder="Waist">
                </div>
                <div class="input-group">
                    <label>Hip Circumference (cm)</label>
                    <input type="number" id="hip" step="0.1" min="1" placeholder="Hip">
                </div>
                <div class="input-group">
                    <label>Neck Circumference (cm)</label>
                    <input type="number" id="neck" step="0.1" min="1" placeholder="Neck">
                </div>
                <button class="btn" onclick="calculateFatPercentage()">Calculate Body Fat %</button>
                <div id="fatPercentageResult" class="result-box"></div>
            `
        },
        'gestational-age': {
            title: 'Gestational Age Calculator',
            html: `
                <div class="input-group">
                    <label>First Day of Last Menstrual Period (LMP)</label>
                    <input type="date" id="lmpDate">
                </div>
                <button class="btn" onclick="calculateGestationalAge()">Calculate Gestational Age</button>
                <div id="gestationalResult" class="result-box"></div>
            `
        },
        'bmi': {
            title: 'BMI (Body Mass Index) Calculator',
            html: `
                <div class="input-group">
                    <label>Weight (kg)</label>
                    <input type="number" id="bmiWeight" step="0.1" min="1" placeholder="Weight in kg">
                </div>
                <div class="input-group">
                    <label>Height (cm)</label>
                    <input type="number" id="bmiHeight" step="0.1" min="1" placeholder="Height in cm">
                </div>
                <button class="btn" onclick="calculateBMI()">Calculate BMI</button>
                <div id="bmiResult" class="result-box"></div>
            `
        }
    };
    
    return calculators[type] || { title: 'Calculator', html: '<p>Calculator not found</p>' };
}

// Calculator calculation functions

function calculateCGPA() {
    const numSemesters = parseInt(document.getElementById('numSemesters').value);
    let totalCredits = 0;
    let weightedSum = 0;
    
    for(let i = 1; i <= numSemesters; i++) {
        const sgpa = parseFloat(document.getElementById('sgpa' + i).value) || 0;
        const credits = parseFloat(document.getElementById('credits' + i).value) || 0;
        
        weightedSum += sgpa * credits;
        totalCredits += credits;
    }
    
    const cgpa = totalCredits > 0 ? (weightedSum / totalCredits).toFixed(2) : 0;
    
    document.getElementById('cgpaResult').innerHTML = `
        <div class="result-label">Your CGPA</div>
        <div class="result-value">${cgpa}</div>
        <div class="result-details">
            <div class="result-item"><strong>Total Credits:</strong> ${totalCredits}</div>
            <div class="result-item"><strong>Percentage (×9.5):</strong> ${(cgpa * 9.5).toFixed(2)}%</div>
        </div>
    `;
    document.getElementById('cgpaResult').classList.add('show');
}

function calculateSGPA() {
    const numSubjects = parseInt(document.getElementById('numSubjects').value);
    let totalCredits = 0;
    let weightedSum = 0;
    
    for(let i = 1; i <= numSubjects; i++) {
        const grade = parseFloat(document.getElementById('grade' + i).value) || 0;
        const credits = parseFloat(document.getElementById('subCredits' + i).value) || 0;
        
        weightedSum += grade * credits;
        totalCredits += credits;
    }
    
    const sgpa = totalCredits > 0 ? (weightedSum / totalCredits).toFixed(2) : 0;
    
    document.getElementById('sgpaResult').innerHTML = `
        <div class="result-label">Your SGPA</div>
        <div class="result-value">${sgpa}</div>
        <div class="result-details">
            <div class="result-item"><strong>Total Credits:</strong> ${totalCredits}</div>
            <div class="result-item"><strong>Total Grade Points:</strong> ${weightedSum.toFixed(2)}</div>
        </div>
    `;
    document.getElementById('sgpaResult').classList.add('show');
}

function convertCGPAToPercentage() {
    const cgpa = parseFloat(document.getElementById('cgpaInput').value);
    const method = parseFloat(document.getElementById('conversionMethod').value);
    
    if(!cgpa || cgpa < 0 || cgpa > 10) {
        alert('Please enter a valid CGPA between 0 and 10');
        return;
    }
    
    const percentage = (cgpa * method).toFixed(2);
    
    document.getElementById('conversionResult').innerHTML = `
        <div class="result-label">Percentage</div>
        <div class="result-value">${percentage}%</div>
        <div class="result-details">
            <div class="result-item"><strong>CGPA:</strong> ${cgpa}</div>
            <div class="result-item"><strong>Conversion Factor:</strong> ×${method}</div>
        </div>
    `;
    document.getElementById('conversionResult').classList.add('show');
}

function convertPercentageToCGPA() {
    const percentage = parseFloat(document.getElementById('percentageInput').value);
    const method = parseFloat(document.getElementById('conversionMethodP').value);
    
    if(!percentage || percentage < 0 || percentage > 100) {
        alert('Please enter a valid percentage between 0 and 100');
        return;
    }
    
    const cgpa = (percentage / method).toFixed(2);
    
    document.getElementById('conversionResultP').innerHTML = `
        <div class="result-label">CGPA</div>
        <div class="result-value">${cgpa}</div>
        <div class="result-details">
            <div class="result-item"><strong>Percentage:</strong> ${percentage}%</div>
            <div class="result-item"><strong>Conversion Factor:</strong> ÷${method}</div>
        </div>
    `;
    document.getElementById('conversionResultP').classList.add('show');
}

function calculateMarksPercentage() {
    const maxMarks = parseFloat(document.getElementById('maxMarks').value) || 100;
    let totalMarks = 0;
    
    for(let i = 1; i <= 6; i++) {
        const marks = parseFloat(document.getElementById('subject' + i).value) || 0;
        totalMarks += marks;
    }
    
    const totalPossible = maxMarks * 6;
    const percentage = ((totalMarks / totalPossible) * 100).toFixed(2);
    
    document.getElementById('marksResult').innerHTML = `
        <div class="result-label">Percentage</div>
        <div class="result-value">${percentage}%</div>
        <div class="result-details">
            <div class="result-item"><strong>Total Marks Obtained:</strong> ${totalMarks}</div>
            <div class="result-item"><strong>Total Maximum Marks:</strong> ${totalPossible}</div>
        </div>
    `;
    document.getElementById('marksResult').classList.add('show');
}

function calculateAttendance() {
    const total = parseFloat(document.getElementById('totalClasses').value);
    const attended = parseFloat(document.getElementById('attendedClasses').value);
    
    if(!total || total <= 0) {
        alert('Please enter valid class data');
        return;
    }
    
    const percentage = ((attended / total) * 100).toFixed(2);
    const classesNeededFor75 = Math.max(0, Math.ceil((0.75 * total - attended) / 0.25));
    
    document.getElementById('attendanceResult').innerHTML = `
        <div class="result-label">Attendance Percentage</div>
        <div class="result-value">${percentage}%</div>
        <div class="result-details">
            <div class="result-item"><strong>Classes Attended:</strong> ${attended}</div>
            <div class="result-item"><strong>Total Classes:</strong> ${total}</div>
            <div class="result-item"><strong>Classes Missed:</strong> ${total - attended}</div>
            ${percentage < 75 ? `<div class="result-item" style="color: #ef4444;"><strong>Classes needed for 75%:</strong> ${classesNeededFor75}</div>` : ''}
        </div>
    `;
    document.getElementById('attendanceResult').classList.add('show');
}

function calculateCGPAFromSGPA() {
    const numSem = parseInt(document.getElementById('numSemCGPA').value);
    let totalSGPA = 0;
    
    for(let i = 1; i <= numSem; i++) {
        const sgpa = parseFloat(document.getElementById('sgpaVal' + i).value) || 0;
        totalSGPA += sgpa;
    }
    
    const cgpa = (totalSGPA / numSem).toFixed(2);
    
    document.getElementById('cgpaFromSgpaResult').innerHTML = `
        <div class="result-label">Calculated CGPA</div>
        <div class="result-value">${cgpa}</div>
        <div class="result-details">
            <div class="result-item"><strong>Total Semesters:</strong> ${numSem}</div>
            <div class="result-item"><strong>Average SGPA:</strong> ${cgpa}</div>
            <div class="result-item"><strong>Percentage:</strong> ${(cgpa * 9.5).toFixed(2)}%</div>
        </div>
    `;
    document.getElementById('cgpaFromSgpaResult').classList.add('show');
}

function showValency() {
    const element = document.getElementById('elementSelect').value;
    
    if(!element) {
        alert('Please select an element');
        return;
    }
    
    const [name, valency] = element.split(':');
    
    document.getElementById('valencyResult').innerHTML = `
        <div class="result-label">Valency of ${name}</div>
        <div class="result-value">${valency}</div>
        <div class="result-details">
            <div class="result-item"><strong>Element:</strong> ${document.getElementById('elementSelect').options[document.getElementById('elementSelect').selectedIndex].text}</div>
        </div>
    `;
    document.getElementById('valencyResult').classList.add('show');
}

function calculateProbability() {
    const total = parseFloat(document.getElementById('totalOutcomes').value);
    const favorable = parseFloat(document.getElementById('favorableOutcomes').value);
    
    if(!total || total <= 0 || favorable > total) {
        alert('Please enter valid outcome values');
        return;
    }
    
    const winProbability = ((favorable / total) * 100).toFixed(2);
    const lossProbability = (100 - winProbability).toFixed(2);
    
    document.getElementById('probabilityResult').innerHTML = `
        <div class="result-label">Win Probability</div>
        <div class="result-value">${winProbability}%</div>
        <div class="result-details">
            <div class="result-item"><strong>Loss Probability:</strong> ${lossProbability}%</div>
            <div class="result-item"><strong>Favorable Outcomes:</strong> ${favorable}</div>
            <div class="result-item"><strong>Total Outcomes:</strong> ${total}</div>
            <div class="result-item"><strong>Odds:</strong> ${favorable}:${total - favorable}</div>
        </div>
    `;
    document.getElementById('probabilityResult').classList.add('show');
}

function calculateMentalAge() {
    const actualAge = parseFloat(document.getElementById('actualAge').value);
    const iq = parseFloat(document.getElementById('iqScore').value);
    
    if(!actualAge || !iq) {
        alert('Please enter valid age and IQ score');
        return;
    }
    
    const mentalAge = ((iq / 100) * actualAge).toFixed(1);
    
    let interpretation = '';
    if(iq > 130) interpretation = 'Very Superior Intelligence';
    else if(iq > 120) interpretation = 'Superior Intelligence';
    else if(iq > 110) interpretation = 'High Average Intelligence';
    else if(iq >= 90) interpretation = 'Average Intelligence';
    else if(iq >= 80) interpretation = 'Low Average Intelligence';
    else interpretation = 'Below Average Intelligence';
    
    document.getElementById('mentalAgeResult').innerHTML = `
        <div class="result-label">Mental Age</div>
        <div class="result-value">${mentalAge} years</div>
        <div class="result-details">
            <div class="result-item"><strong>Actual Age:</strong> ${actualAge} years</div>
            <div class="result-item"><strong>IQ Score:</strong> ${iq}</div>
            <div class="result-item"><strong>Classification:</strong> ${interpretation}</div>
        </div>
    `;
    document.getElementById('mentalAgeResult').classList.add('show');
}

function calculate8thPay() {
    const basicPay = parseFloat(document.getElementById('basicPay8th').value);
    const fitment = parseFloat(document.getElementById('fitmentFactor').value);
    
    if(!basicPay) {
        alert('Please enter basic pay');
        return;
    }
    
    const newBasic = Math.round(basicPay * fitment);
    const increment = newBasic - basicPay;
    
    document.getElementById('pay8thResult').innerHTML = `
        <div class="result-label">New Basic Pay (8th CPC)</div>
        <div class="result-value">₹${newBasic.toLocaleString('en-IN')}</div>
        <div class="result-details">
            <div class="result-item"><strong>Current Basic (7th CPC):</strong> ₹${basicPay.toLocaleString('en-IN')}</div>
            <div class="result-item"><strong>Fitment Factor:</strong> ${fitment}</div>
            <div class="result-item"><strong>Increment:</strong> ₹${increment.toLocaleString('en-IN')}</div>
            <div class="result-item"><strong>% Increase:</strong> ${((increment/basicPay)*100).toFixed(2)}%</div>
        </div>
    `;
    document.getElementById('pay8thResult').classList.add('show');
}

function calculate7thPay() {
    const basicPay = parseFloat(document.getElementById('basicPay7th').value);
    const daPercent = parseFloat(document.getElementById('daPercent').value);
    
    if(!basicPay) {
        alert('Please enter basic pay');
        return;
    }
    
    const da = (basicPay * daPercent) / 100;
    const hra = basicPay * 0.24; // Assuming 24% HRA
    const grossSalary = basicPay + da + hra;
    
    document.getElementById('pay7thResult').innerHTML = `
        <div class="result-label">Gross Salary</div>
        <div class="result-value">₹${Math.round(grossSalary).toLocaleString('en-IN')}</div>
        <div class="result-details">
            <div class="result-item"><strong>Basic Pay:</strong> ₹${basicPay.toLocaleString('en-IN')}</div>
            <div class="result-item"><strong>DA (${daPercent}%):</strong> ₹${Math.round(da).toLocaleString('en-IN')}</div>
            <div class="result-item"><strong>HRA (24%):</strong> ₹${Math.round(hra).toLocaleString('en-IN')}</div>
        </div>
    `;
    document.getElementById('pay7thResult').classList.add('show');
}

function calculateSalaryHike() {
    const currentSalary = parseFloat(document.getElementById('currentSalary').value);
    const hikePercent = parseFloat(document.getElementById('hikePercent').value);
    
    if(!currentSalary || !hikePercent) {
        alert('Please enter valid salary and hike percentage');
        return;
    }
    
    const increment = (currentSalary * hikePercent) / 100;
    const newSalary = currentSalary + increment;
    
    document.getElementById('salaryHikeResult').innerHTML = `
        <div class="result-label">New Salary</div>
        <div class="result-value">₹${Math.round(newSalary).toLocaleString('en-IN')}</div>
        <div class="result-details">
            <div class="result-item"><strong>Current Salary:</strong> ₹${currentSalary.toLocaleString('en-IN')}</div>
            <div class="result-item"><strong>Hike Percentage:</strong> ${hikePercent}%</div>
            <div class="result-item"><strong>Increment Amount:</strong> ₹${Math.round(increment).toLocaleString('en-IN')}</div>
        </div>
    `;
    document.getElementById('salaryHikeResult').classList.add('show');
}

function calculate234B() {
    const taxAmount = parseFloat(document.getElementById('taxAmount').value);
    const months = parseFloat(document.getElementById('delayMonths').value);
    const rate = parseFloat(document.getElementById('interestRate').value);
    
    if(!taxAmount || !months) {
        alert('Please enter valid values');
        return;
    }
    
    const interest = (taxAmount * rate * months) / 100;
    const total = taxAmount + interest;
    
    document.getElementById('interest234bResult').innerHTML = `
        <div class="result-label">Interest Under Section 234B</div>
        <div class="result-value">₹${Math.round(interest).toLocaleString('en-IN')}</div>
        <div class="result-details">
            <div class="result-item"><strong>Tax Amount:</strong> ₹${taxAmount.toLocaleString('en-IN')}</div>
            <div class="result-item"><strong>Delay Period:</strong> ${months} month(s)</div>
            <div class="result-item"><strong>Interest Rate:</strong> ${rate}% per month</div>
            <div class="result-item"><strong>Total Payable:</strong> ₹${Math.round(total).toLocaleString('en-IN')}</div>
        </div>
    `;
    document.getElementById('interest234bResult').classList.add('show');
}

function calculateGoldPrice() {
    const rate = parseFloat(document.getElementById('goldRate').value);
    const weight = parseFloat(document.getElementById('goldWeight').value);
    const making = parseFloat(document.getElementById('makingCharges').value);
    const gst = parseFloat(document.getElementById('gstRate').value);
    
    if(!rate || !weight) {
        alert('Please enter valid values');
        return;
    }
    
    const goldCost = rate * weight;
    const makingCost = making * weight;
    const subtotal = goldCost + makingCost;
    const gstAmount = (subtotal * gst) / 100;
    const totalPrice = subtotal + gstAmount;
    
    document.getElementById('goldPriceResult').innerHTML = `
        <div class="result-label">Total Gold Price</div>
        <div class="result-value">₹${Math.round(totalPrice).toLocaleString('en-IN')}</div>
        <div class="result-details">
            <div class="result-item"><strong>Gold Cost:</strong> ₹${Math.round(goldCost).toLocaleString('en-IN')}</div>
            <div class="result-item"><strong>Making Charges:</strong> ₹${Math.round(makingCost).toLocaleString('en-IN')}</div>
            <div class="result-item"><strong>GST (${gst}%):</strong> ₹${Math.round(gstAmount).toLocaleString('en-IN')}</div>
        </div>
    `;
    document.getElementById('goldPriceResult').classList.add('show');
}

function calculateLTP() {
    const prevClose = parseFloat(document.getElementById('prevClose').value);
    const change = parseFloat(document.getElementById('changeAmount').value);
    
    if(!prevClose) {
        alert('Please enter previous close price');
        return;
    }
    
    const ltp = prevClose + change;
    const changePercent = ((change / prevClose) * 100).toFixed(2);
    
    document.getElementById('ltpResult').innerHTML = `
        <div class="result-label">Last Traded Price (LTP)</div>
        <div class="result-value">₹${ltp.toFixed(2)}</div>
        <div class="result-details">
            <div class="result-item"><strong>Previous Close:</strong> ₹${prevClose.toFixed(2)}</div>
            <div class="result-item"><strong>Change:</strong> ₹${change.toFixed(2)} (${changePercent}%)</div>
            <div class="result-item" style="color: ${change >= 0 ? '#10b981' : '#ef4444'};"><strong>Status:</strong> ${change >= 0 ? 'Gain' : 'Loss'}</div>
        </div>
    `;
    document.getElementById('ltpResult').classList.add('show');
}

function calculateEMI() {
    const principal = parseFloat(document.getElementById('loanAmount').value);
    const annualRate = parseFloat(document.getElementById('emiInterestRate').value);
    const months = parseFloat(document.getElementById('loanTenure').value);
    
    if(!principal || !annualRate || !months) {
        alert('Please enter valid loan details');
        return;
    }
    
    const monthlyRate = annualRate / 12 / 100;
    const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;
    
    document.getElementById('emiResult').innerHTML = `
        <div class="result-label">Monthly EMI</div>
        <div class="result-value">₹${Math.round(emi).toLocaleString('en-IN')}</div>
        <div class="result-details">
            <div class="result-item"><strong>Loan Amount:</strong> ₹${principal.toLocaleString('en-IN')}</div>
            <div class="result-item"><strong>Total Interest:</strong> ₹${Math.round(totalInterest).toLocaleString('en-IN')}</div>
            <div class="result-item"><strong>Total Payment:</strong> ₹${Math.round(totalPayment).toLocaleString('en-IN')}</div>
            <div class="result-item"><strong>Tenure:</strong> ${months} months (${(months/12).toFixed(1)} years)</div>
        </div>
    `;
    document.getElementById('emiResult').classList.add('show');
}

function calculate2041Rule() {
    const carPrice = parseFloat(document.getElementById('carPrice').value);
    const downPayment = parseFloat(document.getElementById('downPayment').value);
    const monthlyIncome = parseFloat(document.getElementById('monthlyIncome').value);
    const years = parseFloat(document.getElementById('tenureYears').value);
    const rate = parseFloat(document.getElementById('ruleInterestRate').value);
    
    if(!carPrice || !monthlyIncome) {
        alert('Please enter valid details');
        return;
    }
    
    // Rule checks
    const requiredDownPayment = carPrice * 0.2;
    const loanAmount = carPrice - downPayment;
    const months = years * 12;
    const monthlyRate = rate / 12 / 100;
    const emi = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    const maxAllowedEMI = monthlyIncome * 0.1;
    
    const rule1 = downPayment >= requiredDownPayment;
    const rule2 = years <= 4;
    const rule3 = emi <= maxAllowedEMI;
    
    const passed = rule1 && rule2 && rule3;
    
    document.getElementById('rule2041Result').innerHTML = `
        <div class="result-label">${passed ? '✅ Passed 20-4-10 Rule' : '❌ Failed 20-4-10 Rule'}</div>
        <div class="result-value">EMI: ₹${Math.round(emi).toLocaleString('en-IN')}</div>
        <div class="result-details">
            <div class="result-item" style="color: ${rule1 ? '#10b981' : '#ef4444'};">
                <strong>20% Down:</strong> ${rule1 ? 'Pass' : 'Fail'} (₹${Math.round(downPayment).toLocaleString('en-IN')} / ₹${Math.round(requiredDownPayment).toLocaleString('en-IN')} required)
            </div>
            <div class="result-item" style="color: ${rule2 ? '#10b981' : '#ef4444'};">
                <strong>4 Years Max:</strong> ${rule2 ? 'Pass' : 'Fail'} (${years} years)
            </div>
            <div class="result-item" style="color: ${rule3 ? '#10b981' : '#ef4444'};">
                <strong>10% Income:</strong> ${rule3 ? 'Pass' : 'Fail'} (₹${Math.round(emi).toLocaleString('en-IN')} / ₹${Math.round(maxAllowedEMI).toLocaleString('en-IN')} max)
            </div>
        </div>
    `;
    document.getElementById('rule2041Result').classList.add('show');
}

function calculateACBill() {
    const wattage = parseFloat(document.getElementById('acWattage').value);
    const hours = parseFloat(document.getElementById('hoursPerDay').value);
    const days = parseFloat(document.getElementById('daysUsed').value);
    const rate = parseFloat(document.getElementById('electricityRate').value);
    
    if(!wattage || !hours || !days || !rate) {
        alert('Please enter all values');
        return;
    }
    
    const unitsPerDay = (wattage * hours) / 1000;
    const totalUnits = unitsPerDay * days;
    const totalBill = totalUnits * rate;
    
    document.getElementById('acBillResult').innerHTML = `
        <div class="result-label">Estimated Electricity Bill</div>
        <div class="result-value">₹${Math.round(totalBill).toLocaleString('en-IN')}</div>
        <div class="result-details">
            <div class="result-item"><strong>Units per Day:</strong> ${unitsPerDay.toFixed(2)} kWh</div>
            <div class="result-item"><strong>Total Units:</strong> ${totalUnits.toFixed(2)} kWh</div>
            <div class="result-item"><strong>Usage Duration:</strong> ${hours} hrs/day × ${days} days</div>
            <div class="result-item"><strong>Rate:</strong> ₹${rate} per unit</div>
        </div>
    `;
    document.getElementById('acBillResult').classList.add('show');
}

function calculateNumerology() {
    const name = document.getElementById('fullName').value.toUpperCase();
    
    if(!name) {
        alert('Please enter your name');
        return;
    }
    
    const numerologyMap = {
        'A': 1, 'B': 2, 'C': 3, 'D': 4, 'E': 5, 'F': 6, 'G': 7, 'H': 8, 'I': 9,
        'J': 1, 'K': 2, 'L': 3, 'M': 4, 'N': 5, 'O': 6, 'P': 7, 'Q': 8, 'R': 9,
        'S': 1, 'T': 2, 'U': 3, 'V': 4, 'W': 5, 'X': 6, 'Y': 7, 'Z': 8
    };
    
    let sum = 0;
    for(let char of name) {
        if(numerologyMap[char]) {
            sum += numerologyMap[char];
        }
    }
    
    // Reduce to single digit
    while(sum > 9 && sum !== 11 && sum !== 22 && sum !== 33) {
        sum = String(sum).split('').reduce((a, b) => a + parseInt(b), 0);
    }
    
    const meanings = {
        1: 'Leader, Independent, Ambitious',
        2: 'Cooperative, Diplomatic, Balanced',
        3: 'Creative, Expressive, Optimistic',
        4: 'Practical, Hardworking, Loyal',
        5: 'Adventurous, Freedom-loving, Dynamic',
        6: 'Nurturing, Responsible, Harmonious',
        7: 'Analytical, Spiritual, Introspective',
        8: 'Ambitious, Successful, Material',
        9: 'Humanitarian, Compassionate, Selfless',
        11: 'Intuitive, Inspirational, Spiritual (Master Number)',
        22: 'Master Builder, Visionary, Practical (Master Number)',
        33: 'Master Teacher, Compassionate, Selfless (Master Number)'
    };
    
    document.getElementById('numerologyResult').innerHTML = `
        <div class="result-label">Your Numerology Number</div>
        <div class="result-value">${sum}</div>
        <div class="result-details">
            <div class="result-item"><strong>Name:</strong> ${name}</div>
            <div class="result-item"><strong>Meaning:</strong> ${meanings[sum]}</div>
        </div>
    `;
    document.getElementById('numerologyResult').classList.add('show');
}

function calculateMulank() {
    const dob = document.getElementById('dobMulank').value;
    
    if(!dob) {
        alert('Please select your date of birth');
        return;
    }
    
    const date = new Date(dob);
    const day = date.getDate();
    
    let mulank = day;
    while(mulank > 9) {
        mulank = String(mulank).split('').reduce((a, b) => a + parseInt(b), 0);
    }
    
    const meanings = {
        1: 'सूर्य (Sun) - Leadership, Confidence',
        2: 'चंद्र (Moon) - Emotional, Creative',
        3: 'गुरु (Jupiter) - Wisdom, Knowledge',
        4: 'राहु (Rahu) - Unconventional, Revolutionary',
        5: 'बुध (Mercury) - Communication, Intellect',
        6: 'शुक्र (Venus) - Love, Beauty, Luxury',
        7: 'केतु (Ketu) - Spirituality, Mysticism',
        8: 'शनि (Saturn) - Discipline, Karma',
        9: 'मंगल (Mars) - Energy, Courage'
    };
    
    document.getElementById('mulankResult').innerHTML = `
        <div class="result-label">आपका मूलांक (Your Mulank)</div>
        <div class="result-value">${mulank}</div>
        <div class="result-details">
            <div class="result-item"><strong>Date of Birth:</strong> ${day}</div>
            <div class="result-item"><strong>Ruling Planet:</strong> ${meanings[mulank]}</div>
        </div>
    `;
    document.getElementById('mulankResult').classList.add('show');
}

function calculateMarriageCompatibility() {
    const name1 = document.getElementById('partner1Name').value;
    const dob1 = document.getElementById('partner1DOB').value;
    const name2 = document.getElementById('partner2Name').value;
    const dob2 = document.getElementById('partner2DOB').value;
    
    if(!name1 || !dob1 || !name2 || !dob2) {
        alert('Please enter all details');
        return;
    }
    
    // Calculate life path numbers
    const getLifePath = (dateStr) => {
        const date = new Date(dateStr);
        let sum = date.getDate() + (date.getMonth() + 1) + date.getFullYear();
        while(sum > 9 && sum !== 11 && sum !== 22) {
            sum = String(sum).split('').reduce((a, b) => a + parseInt(b), 0);
        }
        return sum;
    };
    
    const life1 = getLifePath(dob1);
    const life2 = getLifePath(dob2);
    
    // Simple compatibility calculation
    const diff = Math.abs(life1 - life2);
    let compatibility = 85 - (diff * 5);
    compatibility = Math.max(50, Math.min(100, compatibility));
    
    let rating = '';
    if(compatibility >= 90) rating = 'Excellent Match! ⭐⭐⭐⭐⭐';
    else if(compatibility >= 80) rating = 'Very Good Match ⭐⭐⭐⭐';
    else if(compatibility >= 70) rating = 'Good Match ⭐⭐⭐';
    else if(compatibility >= 60) rating = 'Average Match ⭐⭐';
    else rating = 'Needs Work ⭐';
    
    document.getElementById('marriageResult').innerHTML = `
        <div class="result-label">Compatibility Score</div>
        <div class="result-value">${compatibility}%</div>
        <div class="result-details">
            <div class="result-item"><strong>Rating:</strong> ${rating}</div>
            <div class="result-item"><strong>${name1}'s Life Path:</strong> ${life1}</div>
            <div class="result-item"><strong>${name2}'s Life Path:</strong> ${life2}</div>
            <div class="result-item" style="font-size: 0.85rem; color: #64748b; margin-top: 10px;">
                Note: This is for entertainment purposes only
            </div>
        </div>
    `;
    document.getElementById('marriageResult').classList.add('show');
}

function calculateAge() {
    const dob = new Date(document.getElementById('dobAge').value);
    const asOf = new Date(document.getElementById('asOfDate').value);
    
    if(!dob || !asOf) {
        alert('Please select both dates');
        return;
    }
    
    let years = asOf.getFullYear() - dob.getFullYear();
    let months = asOf.getMonth() - dob.getMonth();
    let days = asOf.getDate() - dob.getDate();
    
    if(days < 0) {
        months--;
        days += new Date(asOf.getFullYear(), asOf.getMonth(), 0).getDate();
    }
    
    if(months < 0) {
        years--;
        months += 12;
    }
    
    const totalDays = Math.floor((asOf - dob) / (1000 * 60 * 60 * 24));
    const totalMonths = years * 12 + months;
    
    document.getElementById('ageResult').innerHTML = `
        <div class="result-label">Age</div>
        <div class="result-value">${years} years, ${months} months, ${days} days</div>
        <div class="result-details">
            <div class="result-item"><strong>Total Months:</strong> ${totalMonths}</div>
            <div class="result-item"><strong>Total Days:</strong> ${totalDays.toLocaleString('en-IN')}</div>
            <div class="result-item"><strong>Total Hours:</strong> ${(totalDays * 24).toLocaleString('en-IN')}</div>
        </div>
    `;
    document.getElementById('ageResult').classList.add('show');
}

function calculateAgeFromDOB() {
    const dobInput = document.getElementById('dobInput').value;
    const dobParts = dobInput.split('-');
    
    if(dobParts.length !== 3) {
        alert('Please enter date in DD-MM-YYYY format');
        return;
    }
    
    const dob = new Date(dobParts[2], dobParts[1] - 1, dobParts[0]);
    const today = new Date();
    
    let years = today.getFullYear() - dob.getFullYear();
    let months = today.getMonth() - dob.getMonth();
    let days = today.getDate() - dob.getDate();
    
    if(days < 0) {
        months--;
        days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }
    
    if(months < 0) {
        years--;
        months += 12;
    }
    
    document.getElementById('ageDOBResult').innerHTML = `
        <div class="result-label">Your Age</div>
        <div class="result-value">${years} years, ${months} months, ${days} days</div>
        <div class="result-details">
            <div class="result-item"><strong>Date of Birth:</strong> ${dobInput}</div>
            <div class="result-item"><strong>Next Birthday:</strong> ${dobParts[0]}-${dobParts[1]}-${today.getFullYear() + (months < 0 || (months === 0 && days < 0) ? 0 : 1)}</div>
        </div>
    `;
    document.getElementById('ageDOBResult').classList.add('show');
}

function calculateMileage() {
    const distance = parseFloat(document.getElementById('distance').value);
    const fuel = parseFloat(document.getElementById('fuelConsumed').value);
    
    if(!distance || !fuel) {
        alert('Please enter valid values');
        return;
    }
    
    const mileage = (distance / fuel).toFixed(2);
    
    let rating = '';
    if(mileage > 25) rating = 'Excellent! 🌟';
    else if(mileage > 20) rating = 'Very Good 👍';
    else if(mileage > 15) rating = 'Good ✓';
    else if(mileage > 10) rating = 'Average';
    else rating = 'Below Average';
    
    document.getElementById('mileageResult').innerHTML = `
        <div class="result-label">Mileage/Average</div>
        <div class="result-value">${mileage} km/L</div>
        <div class="result-details">
            <div class="result-item"><strong>Distance:</strong> ${distance} km</div>
            <div class="result-item"><strong>Fuel Used:</strong> ${fuel} liters</div>
            <div class="result-item"><strong>Rating:</strong> ${rating}</div>
        </div>
    `;
    document.getElementById('mileageResult').classList.add('show');
}

function calculateConcreteMix() {
    const volume = parseFloat(document.getElementById('concreteVolume').value);
    const ratio = document.getElementById('mixRatio').value;
    
    if(!volume) {
        alert('Please enter volume');
        return;
    }
    
    const ratios = {
        '1-2-4': [1, 2, 4],
        '1-1.5-3': [1, 1.5, 3],
        '1-3-6': [1, 3, 6]
    };
    
    const [c, s, a] = ratios[ratio];
    const total = c + s + a;
    
    // Assuming 1.54 is dry volume factor
    const dryVolume = volume * 1.54;
    
    const cement = (c / total) * dryVolume;
    const sand = (s / total) * dryVolume;
    const aggregate = (a / total) * dryVolume;
    
    // Convert to practical units
    const cementBags = (cement * 1440) / 50; // 1m³ cement = 1440 kg, bag = 50kg
    const sandCFT = sand * 35.31; // 1m³ = 35.31 CFT
    const aggregateCFT = aggregate * 35.31;
    
    document.getElementById('concreteResult').innerHTML = `
        <div class="result-label">Materials Required</div>
        <div class="result-value">${ratio.replace(/-/g, ':')} Mix</div>
        <div class="result-details">
            <div class="result-item"><strong>Cement:</strong> ${cementBags.toFixed(2)} bags (50kg)</div>
            <div class="result-item"><strong>Sand:</strong> ${sandCFT.toFixed(2)} CFT (${sand.toFixed(2)} m³)</div>
            <div class="result-item"><strong>Aggregate:</strong> ${aggregateCFT.toFixed(2)} CFT (${aggregate.toFixed(2)} m³)</div>
            <div class="result-item"><strong>Concrete Volume:</strong> ${volume} m³</div>
        </div>
    `;
    document.getElementById('concreteResult').classList.add('show');
}

function calculatePeriod() {
    const lastPeriod = new Date(document.getElementById('lastPeriodDate').value);
    const cycleLength = parseInt(document.getElementById('cycleLength').value);
    
    if(!lastPeriod || !cycleLength) {
        alert('Please enter all details');
        return;
    }
    
    const nextPeriod = new Date(lastPeriod);
    nextPeriod.setDate(nextPeriod.getDate() + cycleLength);
    
    const ovulationDay = new Date(nextPeriod);
    ovulationDay.setDate(ovulationDay.getDate() - 14);
    
    const fertileStart = new Date(ovulationDay);
    fertileStart.setDate(fertileStart.getDate() - 5);
    
    const fertileEnd = new Date(ovulationDay);
    fertileEnd.setDate(fertileEnd.getDate() + 1);
    
    document.getElementById('periodResult').innerHTML = `
        <div class="result-label">Next Period Date</div>
        <div class="result-value">${nextPeriod.toLocaleDateString('en-GB')}</div>
        <div class="result-details">
            <div class="result-item"><strong>Ovulation Day:</strong> ${ovulationDay.toLocaleDateString('en-GB')}</div>
            <div class="result-item"><strong>Fertile Window:</strong> ${fertileStart.toLocaleDateString('en-GB')} to ${fertileEnd.toLocaleDateString('en-GB')}</div>
            <div class="result-item"><strong>Cycle Length:</strong> ${cycleLength} days</div>
        </div>
    `;
    document.getElementById('periodResult').classList.add('show');
}

function calculateFatPercentage() {
    const gender = document.getElementById('gender').value;
    const age = parseFloat(document.getElementById('ageForFat').value);
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);
    const waist = parseFloat(document.getElementById('waist').value);
    const hip = parseFloat(document.getElementById('hip').value);
    const neck = parseFloat(document.getElementById('neck').value);
    
    if(!weight || !height || !waist || !neck) {
        alert('Please enter all required measurements');
        return;
    }
    
    // US Navy Method
    let bodyFat;
    if(gender === 'male') {
        bodyFat = 495 / (1.0324 - 0.19077 * Math.log10(waist - neck) + 0.15456 * Math.log10(height)) - 450;
    } else {
        bodyFat = 495 / (1.29579 - 0.35004 * Math.log10(waist + hip - neck) + 0.22100 * Math.log10(height)) - 450;
    }
    
    bodyFat = Math.max(0, bodyFat).toFixed(1);
    
    let category = '';
    if(gender === 'male') {
        if(bodyFat < 6) category = 'Essential Fat';
        else if(bodyFat < 14) category = 'Athletes';
        else if(bodyFat < 18) category = 'Fitness';
        else if(bodyFat < 25) category = 'Average';
        else category = 'Obese';
    } else {
        if(bodyFat < 14) category = 'Essential Fat';
        else if(bodyFat < 21) category = 'Athletes';
        else if(bodyFat < 25) category = 'Fitness';
        else if(bodyFat < 32) category = 'Average';
        else category = 'Obese';
    }
    
    document.getElementById('fatPercentageResult').innerHTML = `
        <div class="result-label">Body Fat Percentage</div>
        <div class="result-value">${bodyFat}%</div>
        <div class="result-details">
            <div class="result-item"><strong>Category:</strong> ${category}</div>
            <div class="result-item"><strong>Method:</strong> US Navy Formula</div>
            <div class="result-item"><strong>Fat Mass:</strong> ${(weight * bodyFat / 100).toFixed(1)} kg</div>
            <div class="result-item"><strong>Lean Mass:</strong> ${(weight - weight * bodyFat / 100).toFixed(1)} kg</div>
        </div>
    `;
    document.getElementById('fatPercentageResult').classList.add('show');
}

function calculateGestationalAge() {
    const lmp = new Date(document.getElementById('lmpDate').value);
    
    if(!lmp) {
        alert('Please select LMP date');
        return;
    }
    
    const today = new Date();
    const diffTime = today - lmp;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    const weeks = Math.floor(diffDays / 7);
    const days = diffDays % 7;
    
    const dueDate = new Date(lmp);
    dueDate.setDate(dueDate.getDate() + 280); // 40 weeks
    
    const trimester = weeks < 13 ? 'First' : weeks < 27 ? 'Second' : 'Third';
    
    document.getElementById('gestationalResult').innerHTML = `
        <div class="result-label">Gestational Age</div>
        <div class="result-value">${weeks} weeks ${days} days</div>
        <div class="result-details">
            <div class="result-item"><strong>Due Date:</strong> ${dueDate.toLocaleDateString('en-GB')}</div>
            <div class="result-item"><strong>Trimester:</strong> ${trimester}</div>
            <div class="result-item"><strong>Days Pregnant:</strong> ${diffDays} days</div>
            <div class="result-item"><strong>Days Until Due:</strong> ${280 - diffDays} days</div>
        </div>
    `;
    document.getElementById('gestationalResult').classList.add('show');
}

function calculateBMI() {
    const weight = parseFloat(document.getElementById('bmiWeight').value);
    const height = parseFloat(document.getElementById('bmiHeight').value);
    
    if(!weight || !height) {
        alert('Please enter valid weight and height');
        return;
    }
    
    const heightM = height / 100;
    const bmi = (weight / (heightM * heightM)).toFixed(1);
    
    let category = '';
    let color = '';
    if(bmi < 18.5) {
        category = 'Underweight';
        color = '#f59e0b';
    } else if(bmi < 25) {
        category = 'Normal Weight';
        color = '#10b981';
    } else if(bmi < 30) {
        category = 'Overweight';
        color = '#f59e0b';
    } else {
        category = 'Obese';
        color = '#ef4444';
    }
    
    const idealWeightMin = (18.5 * heightM * heightM).toFixed(1);
    const idealWeightMax = (24.9 * heightM * heightM).toFixed(1);
    
    document.getElementById('bmiResult').innerHTML = `
        <div class="result-label">Your BMI</div>
        <div class="result-value">${bmi}</div>
        <div class="result-details">
            <div class="result-item" style="color: ${color};"><strong>Category:</strong> ${category}</div>
            <div class="result-item"><strong>Weight:</strong> ${weight} kg</div>
            <div class="result-item"><strong>Height:</strong> ${height} cm</div>
            <div class="result-item"><strong>Ideal Weight Range:</strong> ${idealWeightMin} - ${idealWeightMax} kg</div>
        </div>
    `;
    document.getElementById('bmiResult').classList.add('show');
}
