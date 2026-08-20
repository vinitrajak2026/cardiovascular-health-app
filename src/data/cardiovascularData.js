export const disorders = [
  {
    id: 'hypertension',
    name: 'Hypertension',
    area: 'Blood vessels & Heart',
    summary: 'Persistently raised blood pressure that places extra strain on the heart and blood vessels over time.',
    overview: 'Hypertension (high blood pressure) occurs when the force of blood pushing against artery walls is consistently too high. Often called a "silent killer" because it typically has no visible symptoms in early stages, untreated hypertension significantly increases the risk of heart disease, stroke, and kidney damage.',
    symptoms: ['Headache', 'Dizziness', 'Chest discomfort', 'Shortness of breath', 'Blurred vision'],
    risks: ['High sodium intake', 'Physical inactivity', 'Family history', 'Age over 55', 'Excess alcohol consumption', 'Chronic stress'],
    causes: ['Primary (essential) hypertension develops gradually with age and lifestyle factors. Secondary hypertension can be caused by underlying conditions like kidney disease, hormonal disorders, or specific medications.'],
    diagnosis: 'Diagnosed through repeated blood pressure measurements using an upper-arm cuff, ambulatory blood pressure monitoring, urinalysis, blood tests, and an electrocardiogram (ECG).',
    treatment: 'Managed through lifestyle modifications (DASH diet, salt reduction, regular exercise) and anti-hypertensive medications prescribed by a clinician (such as ACE inhibitors, ARBs, or diuretics).',
    prevention: 'Maintain a balanced diet low in sodium, engage in at least 150 minutes of moderate physical activity per week, limit alcohol, avoid tobacco, and schedule routine health screenings.',
    management: 'Regular self-monitoring of blood pressure at home, taking prescribed medications consistently, managing stress, and attending regular follow-up visits with your primary care provider.',
    whenToSeekHelp: 'Seek immediate emergency medical attention if blood pressure readings exceed 180/120 mmHg or if accompanied by severe headache, chest pain, numbness/weakness, or difficulty breathing.'
  },
  {
    id: 'cad',
    name: 'Coronary Artery Disease',
    area: 'Heart arteries',
    summary: 'Narrowing or blockage of the coronary arteries that supply oxygen-rich blood to the heart muscle.',
    overview: 'Coronary Artery Disease (CAD) is the most common form of heart disease. It develops when cholesterol plaque builds up inside the arteries that supply blood to the heart (atherosclerosis), causing them to narrow and restrict vital blood flow.',
    symptoms: ['Chest discomfort', 'Shortness of breath', 'Fatigue', 'Pain radiating to neck or arm', 'Palpitations'],
    risks: ['High LDL cholesterol', 'Cigarette smoking', 'Diabetes mellitus', 'High blood pressure', 'Obesity', 'Sedentary lifestyle'],
    causes: ['Plaque accumulation (atherosclerosis) in coronary arteries caused by arterial wall inflammation, high circulating lipids, elevated blood sugar, and vascular damage from smoking or high blood pressure.'],
    diagnosis: 'Evaluated using physical examination, Electrocardiogram (ECG), Echocardiogram, Cardiac Stress Testing, Coronary Computed Tomography Angiography (CCTA), or Invasive Cardiac Catheterization.',
    treatment: 'Combines lipid-lowering and antiplatelet medications, therapeutic lifestyle changes, and when indicated, revascularization procedures like Percutaneous Coronary Intervention (stenting) or Coronary Artery Bypass Graft (CABG).',
    prevention: 'Adopt a heart-healthy Mediterranean-style diet, stop tobacco use, control blood sugar and blood pressure, maintain a healthy body mass index, and exercise regularly.',
    management: 'Participate in cardiac rehabilitation programs, adhere strictly to antiplatelet and cholesterol medications, monitor blood cholesterol levels, and make lasting lifestyle adaptations.',
    whenToSeekHelp: 'Seek emergency care immediately if you experience chest pain, pressure, or tightness lasting more than a few minutes, especially if it spreads to the arm, shoulder, back, or jaw.'
  },
  {
    id: 'heart-attack',
    name: 'Heart Attack',
    area: 'Heart muscle',
    summary: 'A medical emergency occurring when blood flow to a portion of the heart muscle is suddenly severely obstructed.',
    overview: 'A Heart Attack (Myocardial Infarction) occurs when a coronary artery becomes suddenly blocked, usually by a blood clot formed over a ruptured atherosclerotic plaque. Without rapid restoration of blood flow, the deprived heart muscle suffers irreversible damage.',
    symptoms: ['Chest discomfort', 'Shortness of breath', 'Dizziness', 'Weakness', 'Cold sweats', 'Nausea or indigestion'],
    risks: ['Pre-existing Coronary Artery Disease', 'Smoking', 'High blood pressure', 'Diabetes', 'High blood cholesterol', 'Family history of early heart disease'],
    causes: ['Sudden rupture of a lipid plaque in a coronary artery followed by rapid blood clot formation, completely or partially obstructing blood supply to myocardial tissue.'],
    diagnosis: 'Rapid clinical assessment involving emergency 12-lead ECG to detect ischemia/infarction patterns and serial blood cardiac biomarker tests (such as Cardiac Troponin).',
    treatment: 'Requires immediate emergency hospital care: emergency angioplasty with stent placement, thrombolytic (clot-busting) therapy, oxygen support, antiplatelet therapy, and pain relief.',
    prevention: 'Proactively treat CAD and manage cardiovascular risk factors including hypertension, diabetes, and hyperlipidemia. Completely avoid tobacco smoke and follow a heart-healthy diet.',
    management: 'Post-event structured cardiac rehabilitation, long-term antiplatelet and beta-blocker therapy, aggressive lipid control, regular cardiology follow-ups, and emotional support.',
    whenToSeekHelp: 'Call emergency medical services immediately if you or someone else experiences sudden chest pressure, tightness, pain, shortness of breath, unexplained cold sweating, or collapse.'
  },
  {
    id: 'heart-failure',
    name: 'Heart Failure',
    area: 'Heart pumping function',
    summary: 'A chronic condition where the heart muscle is unable to pump blood efficiently enough to meet body needs.',
    overview: 'Heart Failure occurs when the heart muscle becomes weakened, stiffened, or structurally altered over time. As a result, the heart cannot pump adequate oxygenated blood to vital organs, leading to fluid buildup in lungs and body tissues.',
    symptoms: ['Shortness of breath', 'Fatigue', 'Swelling of legs', 'Persistent coughing', 'Rapid weight gain', 'Difficulty lying flat'],
    risks: ['Prior heart attack', 'Uncontrolled hypertension', 'Coronary artery disease', 'Heart valve disease', 'Cardiomyopathy', 'Diabetes'],
    causes: ['Damage or overload to the heart muscle from long-standing high blood pressure, prior myocardial infarction, diseased heart valves, chronic alcohol overuse, or genetic muscle disorders.'],
    diagnosis: 'Diagnosed through clinical examination, Echocardiography (measuring ejection fraction), B-type Natriuretic Peptide (BNP) blood testing, Chest X-ray, and ECG.',
    treatment: 'Multimodal therapy including ACE inhibitors/ARNI, beta-blockers, aldosterone antagonists, SGLT2 inhibitors, diuretics to reduce fluid, and cardiac devices (pacemakers or ICDs) when necessary.',
    prevention: 'Prevent CAD and treat high blood pressure early. Avoid excessive alcohol consumption, abstain from tobacco, maintain physical activity, and control body weight.',
    management: 'Daily morning weight monitoring, strict dietary sodium restriction, consistent medication schedules, fluid balance tracking, and prompt communication of symptom changes with your healthcare team.',
    whenToSeekHelp: 'Seek immediate emergency attention for severe shortness of breath, sudden rapid weight gain (over 2-3 lbs in a day), confusion, or severe leg swelling accompanied by chest tightness.'
  },
  {
    id: 'arrhythmia',
    name: 'Arrhythmia',
    area: 'Heart rhythm & electrical system',
    summary: 'An abnormality in the timing or pattern of the heartbeat, causing it to beat too fast, too slow, or irregularly.',
    overview: 'Arrhythmias occur when the electrical impulses that coordinate heartbeats do not function properly. They can range from harmless extra beats to serious, life-threatening conditions like Atrial Fibrillation or Ventricular Tachycardia.',
    symptoms: ['Palpitations', 'Dizziness', 'Fainting', 'Shortness of breath', 'Fluttering chest feeling', 'Fatigue'],
    risks: ['High blood pressure', 'Structural heart disease', 'Thyroid disorders', 'Excessive caffeine/alcohol', 'Electrolyte imbalances', 'Sleep apnea'],
    causes: ['Disruption of cardiac conduction pathways due to scar tissue from past heart attacks, electrolyte abnormalities, high blood pressure, congenital heart defects, or thyroid imbalances.'],
    diagnosis: 'Evaluated using 12-lead ECG, continuous Holter or event monitoring, electrophysiology studies (EPS), Echocardiogram, and blood electrolyte assessments.',
    treatment: 'Options include antiarrhythmic medications, rate-control drugs, cardioversion, catheter ablation procedures, or implantable medical devices like pacemakers and defibrillators (ICDs).',
    prevention: 'Manage underlying heart conditions, maintain healthy electrolyte levels (potassium/magnesium), limit stimulant intake (caffeine/nicotine), and manage emotional stress.',
    management: 'Take prescribed rhythm/rate medications at exact times, monitor pulse rate at rest, avoid known triggers, and attend regular device/cardiology checks.',
    whenToSeekHelp: 'Seek urgent emergency medical care for sudden unexplained fainting (syncope), prolonged rapid palpitations with dizziness, severe shortness of breath, or chest pain.'
  },
  {
    id: 'stroke',
    name: 'Stroke',
    area: 'Brain blood vessels',
    summary: 'A cerebrovascular emergency where blood flow to a region of the brain is interrupted or reduced.',
    overview: 'A Stroke occurs when blood supply to part of the brain is cut off (Ischemic Stroke) or when a blood vessel in the brain bursts (Hemorrhagic Stroke). Deprived of oxygen, brain cells begin to die within minutes, making rapid intervention critical.',
    symptoms: ['Weakness', 'Dizziness', 'Headache', 'Speech difficulty', 'Facial drooping', 'Numbness on one side of the body'],
    risks: ['Uncontrolled hypertension', 'Atrial fibrillation', 'Diabetes', 'High cholesterol', 'Smoking', 'Physical inactivity'],
    causes: ['Ischemic strokes are caused by blood clots or arterial plaque obstructing cerebral blood flow. Hemorrhagic strokes result from ruptured brain aneurysms or high blood pressure damaging vessel walls.'],
    diagnosis: 'Immediate emergency evaluation using non-contrast Head CT scan or Brain MRI, carotid ultrasound, echocardiogram, and rapid neurological assessments.',
    treatment: 'Ischemic stroke requires urgent clot-dissolving medications (tPA/tenecteplase) within hours or endovascular thrombectomy. Hemorrhagic stroke requires blood pressure control and neurosurgery.',
    prevention: 'Strict control of blood pressure, managing atrial fibrillation with anticoagulants if prescribed, stopping smoking, eating a healthy diet, and exercising regularly.',
    management: 'Comprehensive stroke rehabilitation (physical, occupational, and speech therapy), secondary prevention medications (antiplatelets/anticoagulants, statins), and risk factor reduction.',
    whenToSeekHelp: 'Remember BE-FAST: Call emergency services immediately if you notice Sudden Loss of Balance, Eyesight changes, Facial drooping, Arm weakness, or Speech difficulty.'
  }
];

export const tests = [
  { name: 'Blood pressure measurement', text: 'Measures the systolic and diastolic force of blood against artery walls.' },
  { name: 'Blood tests', text: 'Helps assess cholesterol profile, glucose levels, kidney function, and cardiac biomarkers like Troponin.' },
  { name: 'ECG (Electrocardiogram)', text: 'Records the electrical activity and rhythm of the heart muscle.' },
  { name: 'Echocardiogram', text: 'Uses ultrasound sound waves to create live images of heart structure, valves, and pumping action.' },
  { name: 'Cardiac Stress Testing', text: 'Assesses heart function and blood flow during physical exercise or medication-induced stress.' },
  { name: 'CT Angiography & Imaging', text: 'Provides detailed 3D imagery of coronary blood vessels, heart chambers, or brain circulation.' }
];

export const quiz = [
  [
    'What does an ECG (Electrocardiogram) record?',
    ['Electrical activity of the heart', 'Blood glucose levels', 'Bone mineral density', 'Total lung capacity'],
    0,
    'An ECG measures the electrical signals that control the rhythm and contraction of the heart muscle.'
  ],
  [
    'Which of the following is a key modifiable cardiovascular risk factor?',
    ['Family history', 'Smoking', 'Age', 'Genetic predisposition'],
    1,
    'Smoking is a major modifiable risk factor. Quitting smoking significantly lowers your risk of heart disease.'
  ],
  [
    'What is medical hypertension?',
    ['Low blood sugar levels', 'Persistently raised blood pressure', 'Irregular shallow breathing', 'Joint inflammation'],
    1,
    'Hypertension refers to blood pressure that remains consistently above normal levels, placing strain on arteries and the heart.'
  ],
  [
    'What happens during a heart attack (myocardial infarction)?',
    ['Blood flow to part of the heart muscle is severely blocked', 'A viral infection of the lungs occurs', 'Bones become fragile and brittle', 'Eye pressure increases dramatically'],
    0,
    'A heart attack occurs when a coronary artery becomes obstructed, starving heart tissue of vital oxygenated blood.'
  ],
  [
    'Which lifestyle choice helps lower overall cardiovascular risk?',
    ['Abstaining from tobacco use', 'Skipping regular sleep', 'Avoiding routine health checkups', 'Remaining completely inactive'],
    0,
    'Avoiding tobacco, exercising regularly, and maintaining a healthy diet are primary ways to protect heart health.'
  ],
  [
    'What does heart failure mean clinically?',
    ['The heart has completely stopped beating', 'The heart pumps less effectively than the body requires', 'The heart has an exceptionally fast rhythm', 'A transient headache occurs'],
    1,
    'Heart failure means the heart muscle is weakened or stiffened, impairing its ability to pump sufficient blood to meet body needs.'
  ],
  [
    'Palpitations and a fluttering chest sensation can be a sign of:',
    ['Arrhythmia', 'Bone fracture', 'Allergic rhinitis', 'Skin infection'],
    0,
    'Arrhythmias involve abnormal heart electrical activity, which often feels like rapid, fluttering, or irregular heartbeats (palpitations).'
  ],
  [
    'A stroke primarily affects blood circulation to which organ?',
    ['Brain', 'Stomach', 'Skeletal muscles', 'Kidneys only'],
    0,
    'A stroke is a cerebrovascular event where blood supply to part of the brain is interrupted, risking brain cell damage.'
  ],
  [
    'Which cardiac diagnostic test uses sound waves to create live structural images of the heart?',
    ['Echocardiogram', 'Standard 12-lead ECG', 'Chest X-ray', 'Blood pressure cuff'],
    0,
    'An Echocardiogram is an ultrasound scan of the heart that visualizes heart chambers, muscle thickness, and valve motion.'
  ],
  [
    'Which of these cardiovascular risk factors is considered non-modifiable?',
    ['Physical inactivity', 'Cigarette smoking', 'Family history of heart disease', 'Unhealthy diet'],
    2,
    'Family history and age cannot be altered (non-modifiable), whereas diet, exercise, and smoking habits can be modified.'
  ]
];
