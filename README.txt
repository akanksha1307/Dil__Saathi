DIL SAATHI — Heart Failure Patient Education Website Prototype

FILES
- index.html: responsive single-page website prototype (HTML, CSS and JavaScript in one file).

HOW TO PREVIEW
1. Download/extract the folder.
2. Open index.html in a modern browser.
3. Internet is needed for the optional Google Fonts import; the page otherwise uses browser-safe fallbacks.

WHAT IS INCLUDED
- DIL SAATHI branding and responsive homepage.
- Signature Find Heart Care directory interface with PIN code, state and city filters.
- Patient education sections: understanding heart failure, symptoms, diagnosis, treatment, diet, lifestyle, patient/caregiver support, videos, resources and FAQs.
- Local browser-only sample heart diary for weight, BP, pulse and notes.
- Mobile navigation, FAQ accordion, educational modal pop-ups and accessible form labels.

IMPORTANT IMPLEMENTATION NOTES
- The doctor/hospital directory is intentionally empty until verified data is provided. Do not publish invented listings.
- To add directory records, edit the `directoryData` array in the script section of index.html. Each record can include:
  { name, qualification, specialty, hospital, address, city, state, pincode, phone, mapUrl, appointmentUrl, verified }
- Current heart diary data is stored in the visitor's browser localStorage only. It is a prototype, not a secure patient record system. A production version requires secure backend storage, authentication, consent, privacy/security review and appropriate access controls.
- The educational text is starter copy, not a complete medical content library. It must be reviewed by qualified cardiology/medical reviewers before publication.
- ACC, HFSA, AHA and ESC/HFA materials should be used as references. Do not reproduce copyrighted text, graphics or PDFs without permission. Develop original India-adapted content and cite sources appropriately.
- Before launch, add privacy policy, terms, accessibility review, content references, medical governance, emergency information and a secure CMS/admin interface.
