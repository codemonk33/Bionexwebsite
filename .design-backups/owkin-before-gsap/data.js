

const arrow = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.5"/></svg>';
const diagonalArrow = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12" stroke="currentColor" stroke-width="1.5"/></svg>';
const brandMark = '<svg class="brand-mark" viewBox="0 0 36 36" fill="none" aria-hidden="true"><path d="M7 5h10c13 0 13 13 1 13H7m0 0h12c13 0 13 13 0 13H7V5Z" stroke="currentColor" stroke-width="4"/><path d="m9 6 20 24M9 30 29 6" stroke="currentColor" stroke-width="2"/></svg>';
const icons = {
  patients: '<circle cx="12" cy="8" r="3"/><path d="M5 21v-3a7 7 0 0 1 14 0v3M12 14v7M9 18h6"/>',
  providers: '<path d="M5 4v6a5 5 0 0 0 10 0V4M3 4h4m6 0h4M10 15v2a4 4 0 0 0 8 0v-3"/><circle cx="18" cy="11" r="3"/>',
  laboratories: '<path d="M9 3h6M10 3v7l-6 9a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-9V3M7 16h10M9 19h.01M14 17h.01"/>',
  pharmacies: '<path d="m8 5-4 4a6 6 0 0 0 8 8l5-5a6 6 0 0 0-8-8ZM7 7l8 8"/><path d="m11 19 2 2a5 5 0 0 0 7-7l-2-2"/>',
  insurers: '<path d="m12 3 8 3v6c0 5-8 10-8 10S4 17 4 12V6l8-3Z"/><path d="m8 12 3 3 5-6"/>',
  caregivers: '<path d="M12 21S2 15 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 7-10 13-10 13Z"/><path d="M7 12h3l2-4 2 7 2-3h3"/>',
};
const icon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const audiences = [
  { id: 'patients', name: 'Patients', title: 'Your health. A clearer picture.', text: 'Bring your health journey together. From everyday wellness to ongoing care, we’re building a simpler way to understand your health and stay connected to the people who support it.', features: ['A connected health record', 'Personalized health insights', 'A more coordinated care journey'], label: 'CARE THAT STARTS WITH YOU', metric: 'Every step.', metricLabel: 'A more connected health journey', nodes: ['Your care team', 'Your health records', 'Your wellbeing'] },
  { id: 'providers', name: 'Providers', title: 'More context. More connected care.', text: 'Give care teams a more complete view of the person behind the patient. We’re bringing information and coordination together so providers can focus on delivering thoughtful, personalized care.', features: ['A unified view of patient information', 'Connected referrals and follow-ups', 'Insights to support care decisions'], label: 'BUILT AROUND BETTER CARE', metric: 'One view.', metricLabel: 'The context your care team needs', nodes: ['Patient context', 'Care coordination', 'Clinical insights'] },
  { id: 'laboratories', name: 'Laboratories', title: 'Turn results into the next step.', text: 'Connect diagnostic information with the wider care journey. We’re working toward easier result sharing and clearer communication between laboratories, patients, and their healthcare providers.', features: ['Connected diagnostic workflows', 'Accessible test information', 'Clearer care team communication'], label: 'INSIGHT BEYOND THE TEST', metric: 'Connected.', metricLabel: 'From diagnostics to care', nodes: ['Test requests', 'Lab results', 'Care decisions'] },
  { id: 'pharmacies', name: 'Pharmacies', title: 'A better connection to everyday care.', text: 'Make pharmacies a connected part of the health journey. Our vision brings medication information, care teams, and patients closer together to support continuity of care.', features: ['Connected medication information', 'Closer care team collaboration', 'Support for ongoing health management'], label: 'CONTINUITY IN EVERY CONNECTION', metric: 'In sync.', metricLabel: 'Medication and care, together', nodes: ['Medication records', 'Care teams', 'Patient support'] },
  { id: 'insurers', name: 'Insurers', title: 'A shared view of better health.', text: 'Connect coverage with the care journey. We’re building the foundations for clearer information exchange and more coordinated support across patients, care providers, and insurers.', features: ['More connected information exchange', 'Coordinated care relationships', 'A focus on preventive health'], label: 'A HEALTHIER SHARED FUTURE', metric: 'Aligned.', metricLabel: 'Coverage and care, connected', nodes: ['Coverage', 'Care pathways', 'Prevention'] },
  { id: 'caregivers', name: 'Caregivers', title: 'Closer to the people you care for.', text: 'Give the people who support a patient a place in their care journey. We’re designing ways for caregivers to stay informed and collaborate with care teams, with patient permission at the center.', features: ['Patient-directed information sharing', 'More coordinated care support', 'A clearer picture of the care journey'], label: 'BECAUSE CARE IS PERSONAL', metric: 'Together.', metricLabel: 'Support for those who give support', nodes: ['Loved ones', 'Shared updates', 'Care teams'] },
];


export { arrow, diagonalArrow, brandMark, icon, audiences };
