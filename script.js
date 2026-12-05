// Demo directory data. Replace this array with the verified doctor/hospital dataset supplied by the site owner.
// Suggested production fields: name, qualification, specialty, hospital, address, city, state, pincode, phone, mapUrl, appointmentUrl, verified.

const directoryData = [];

const topicContent = {
    'What is Heart Failure?': 'Heart failure is a condition in which the heart cannot pump blood or fill with blood as well as it should. It does not mean that the heart has stopped. Symptoms and care needs differ between people. A healthcare professional can explain what the diagnosis means for you.',

    'Types of Heart Failure': 'Heart failure may be described using ejection fraction and other clinical findings. Common categories include heart failure with reduced EF (HFrEF), mildly reduced EF (HFmrEF) and preserved EF (HFpEF). Your clinician considers the full clinical picture—not EF alone—to guide care.',

    'Causes and Risk Factors': 'Heart failure can have several causes, including coronary artery disease, previous heart attack, high blood pressure, heart muscle disease, valve disease and some rhythm disorders. Diabetes and kidney disease may also affect heart health. Your clinician can discuss your individual risk factors.',

    'Understanding Ejection Fraction': 'Ejection fraction (EF) is the percentage of blood the left ventricle pumps out with each contraction. It is commonly measured by an echocardiogram. EF is one part of assessing heart function; symptoms, examination and other test results also matter.',

    'Echocardiogram': 'An echocardiogram (echo) is an ultrasound scan that creates images of the heart. It can help assess heart structure, pumping function, valves and other features. Ask your clinician to explain the findings in your report.',

    'BNP and NT-proBNP': 'BNP and NT-proBNP are substances measured in blood tests. Their levels can help clinicians assess people with symptoms that may be related to heart failure. Results need to be interpreted alongside symptoms, examination and other investigations.',

    'Heart failure investigations': 'Your healthcare professional may recommend tests such as ECG, echocardiogram, chest X-ray, blood counts, kidney function, electrolytes, thyroid tests, BNP or NT-proBNP. The choice of tests depends on your symptoms and medical history.',

    'Movement and activity': 'Many people with stable heart failure can benefit from an activity plan suited to their abilities. Ask your care team what activity is appropriate for you. Stop and seek medical advice if you experience new or worsening symptoms.',

    'Sleep and emotional well-being': 'Living with a long-term condition can affect sleep, mood and relationships. Share persistent worry, low mood or sleep difficulties with your healthcare team. Support from family, counselling and appropriate care may help.',

    'Travel and daily life': 'Before travelling, discuss your plans with your healthcare team, especially if symptoms are changing. Plan medication supplies, medical records, rest breaks and access to care at your destination.',

    'Other health conditions': 'High blood pressure, diabetes, kidney disease, sleep apnoea and other conditions can influence heart failure care. Keep your care team informed about all diagnoses, medicines and supplements.'
};


// Show information modal
function showModal(title, body) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = '<p>' + body + '</p>';
    document.getElementById('infoModal').classList.add('show');
}


// Close information modal
function closeModal() {
    document.getElementById('infoModal').classList.remove('show');
}


// Topic information links
document.querySelectorAll('[data-topic]').forEach(a => {
    a.addEventListener('click', e => {
        e.preventDefault();

        const t = a.dataset.topic;

        showModal(
            t,
            topicContent[t] || 'This topic is part of the planned DIL SAATHI patient education library. Detailed, medically reviewed Indian patient content will be added before launch.'
        );
    });
});


// Resource links
document.querySelectorAll('[data-resource]').forEach(a => {
    a.addEventListener('click', e => {
        e.preventDefault();

        showModal(
            a.dataset.resource,
            'This downloadable resource is a planned content deliverable. The final medically reviewed PDF will be added to the DIL SAATHI resource library before launch.'
        );
    });
});


// Symptom awareness checklist
document.querySelector('[data-modal="symptom"]').addEventListener('click', () => {
    showModal(
        'Symptom awareness checklist',
        'Note any new or worsening breathlessness, swelling, unusual tiredness, cough, sleep difficulty or unexpected weight change. Record when it started and whether it is changing. Share these observations with your healthcare professional. For severe or sudden symptoms, seek emergency medical help immediately.'
    );
});


// Modal close events
document.getElementById('modalClose').onclick = closeModal;
document.getElementById('modalDone').onclick = closeModal;

document.getElementById('infoModal').addEventListener('click', e => {
    if (e.target.id === 'infoModal') {
        closeModal();
    }
});


// Directory search supports PIN, city and state.
// No fabricated sample listings are shown.
document.getElementById('directoryForm').addEventListener('submit', e => {
    e.preventDefault();

    const pin = document.getElementById('pin').value.trim();
    const city = document.getElementById('city').value.trim().toLowerCase();
    const state = document.getElementById('state').value.toLowerCase();

    const out = document.getElementById('directoryResults');

    if (pin && !/^\d{6}$/.test(pin)) {
        out.innerHTML = '<div class="empty-state">Please enter a valid 6-digit Indian PIN code.</div>';
        return;
    }

    if (!pin && !city && !state) {
        out.innerHTML = '<div class="empty-state">Enter a PIN code, city or state to search. The directory dataset will be connected when verified listings are supplied.</div>';
        return;
    }

    const matches = directoryData.filter(d =>
        (!pin || String(d.pincode) === pin) &&
        (!city || String(d.city).toLowerCase().includes(city)) &&
        (!state || String(d.state).toLowerCase() === state)
    );

    if (!matches.length) {
        out.innerHTML = '<div class="empty-state">No verified listings are available for this search yet. The directory is designed to display cardiologists and hospitals once the verified location-wise dataset is uploaded.</div>';
        return;
    }

    out.innerHTML = matches.map(d => `
        <article class="result-card">
            <div>
                <h4>${escapeHtml(d.name || d.hospital)}</h4>
                <p>${escapeHtml(d.qualification || d.specialty || 'Heart care')}</p>
                <p><strong>${escapeHtml(d.hospital || '')}</strong></p>
                <p>${escapeHtml(d.address || '')}, ${escapeHtml(d.city || '')}, ${escapeHtml(d.state || '')} – ${escapeHtml(d.pincode || '')}</p>
                <span class="pill">${d.verified ? 'Verified listing' : 'Listing'}</span>
            </div>

            <div class="result-actions">
                ${d.phone ? `<a href="tel:${encodeURIComponent(d.phone)}">Call</a>` : ''}
                ${d.mapUrl ? `<a href="${safeUrl(d.mapUrl)}" target="_blank" rel="noopener">Directions ↗</a>` : ''}
                ${d.appointmentUrl ? `<a href="${safeUrl(d.appointmentUrl)}" target="_blank" rel="noopener">Appointment ↗</a>` : ''}
            </div>
        </article>
    `).join('');
});


// Escape HTML to prevent unsafe HTML insertion
function escapeHtml(v) {
    return String(v ?? '').replace(/[&<>"']/g, c => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[c]));
}


// Validate URLs
function safeUrl(v) {
    try {
        const u = new URL(v);

        return ['https:', 'http:'].includes(u.protocol)
            ? u.href
            : '#';

    } catch {
        return '#';
    }
}


// FAQ accordion
document.querySelectorAll('.faq-q').forEach(q => {
    q.addEventListener('click', () => {
        q.parentElement.classList.toggle('open');
    });
});


// Local-only heart diary demo.
// Production version should use secure authentication, consent and protected storage.
const trackerKey = 'dilSaathiDiaryDemo';

const dateInput = document.getElementById('date');
dateInput.value = new Date().toISOString().slice(0, 10);


// Get saved diary entries
function getEntries() {
    try {
        return JSON.parse(localStorage.getItem(trackerKey) || '[]');
    } catch {
        return [];
    }
}


// Display saved diary entries
function renderEntries() {
    const list = document.getElementById('trackerEntries');
    const items = getEntries();

    if (!items.length) {
        list.innerHTML = '<p style="font-size:.8rem;margin-top:10px">No entries yet. Your saved entries will appear here.</p>';
        return;
    }

    list.innerHTML = items.slice(0, 5).map(x => `
        <div class="tracker-row">
            <span>${escapeHtml(x.date)} · ${escapeHtml(x.notes || 'No notes')}</span>

            <strong>
                ${x.weight ? escapeHtml(x.weight) + ' kg' : ''}
                ${x.bp ? ' · ' + escapeHtml(x.bp) : ''}
                ${x.pulse ? ' · ' + escapeHtml(x.pulse) + ' bpm' : ''}
            </strong>
        </div>
    `).join('');
}


// Save diary entries
document.getElementById('trackerForm').addEventListener('submit', e => {
    e.preventDefault();

    const entry = {
        date: dateInput.value,
        weight: document.getElementById('weight').value,
        bp: document.getElementById('bp').value,
        pulse: document.getElementById('pulse').value,
        notes: document.getElementById('notes').value
    };

    if (!entry.date || (!entry.weight && !entry.bp && !entry.pulse && !entry.notes)) {
        toast('Add a date and at least one detail.');
        return;
    }

    const items = getEntries();

    items.unshift(entry);

    localStorage.setItem(trackerKey, JSON.stringify(items.slice(0, 30)));

    e.target.reset();

    dateInput.value = new Date().toISOString().slice(0, 10);

    renderEntries();

    toast('Diary entry saved on this device.');
});


// Toast notification
function toast(msg) {
    const t = document.getElementById('toast');

    t.textContent = msg;
    t.classList.add('show');

    setTimeout(() => {
        t.classList.remove('show');
    }, 2800);
}


// Initialize diary and footer year
renderEntries();

document.getElementById('year').textContent = new Date().getFullYear();


// Mobile navigation toggle
document.getElementById('menuToggle').addEventListener('click', () => {
    document.getElementById('navLinks').classList.toggle('open');
});


// Close mobile navigation after clicking a link
document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => {
        document.getElementById('navLinks').classList.remove('open');
    });
});