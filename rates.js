/* JSTU পারিতোষিক রেট, ১৬ তম সিন্ডিকেট। শুধু সংখ্যাগুলো বদলাবেন, বাকি কিছু নয়। দুটি সংখ্যা থাকলে দ্বিতীয়টি ন্যূনতম বা সর্বোচ্চ সীমা।
   JSTU honorarium rates, 16th Syndicate. Change only the numbers. A second number is the minimum or maximum. */
window.JSTU_RATES = {
  approved: { bn: "১৬ তম সিন্ডিকেট সভায় অনুমোদিত", en: "Approved in the 16th Syndicate Meeting" },
  rates: {
    /* 1. Question Paper Setting | প্রশ্নপত্র প্রণয়ন */
    "1.1": [1800],  // a) Honours (Undergraduate), Theoretical (2 Hours)
    "1.2": [2400],  // a) Honours (Undergraduate), Theoretical (3 Hours)
    "1.3": [2600],  // a) Honours (Undergraduate), Theoretical (4 Hours)
    "1.4": [500],  // a) Honours (Undergraduate), Class Test / Quiz Test (Practical Max 3)
    "1.5": [600],  // a) Honours (Undergraduate), Mid-Term (1.5 Hours)
    "1.6": [2000],  // Master's (Postgraduate), Theoretical (2 Hours)
    "1.7": [2500],  // Master's (Postgraduate), Theoretical (3 Hours)
    "1.8": [2800],  // Master's (Postgraduate), Theoretical (4 Hours)
    "1.9": [700],  // Master's (Postgraduate), Class/Quiz Test (Practical Max 3)
    "1.10": [800],  // Master's (Postgraduate), Mid-Term (1.5 Hours)
    /* 2. Question Paper Moderation | প্রশ্নপত্র সমীক্ষণ (মডারেশন) */
    "2.1": [2500],  // a) Honours (Undergraduate), Theoretical (2h / 3h / 4h)
    "2.2": [3000],  // b) Master's (Postgraduate), Theoretical (2h / 3h / 4h)
    /* 3. Question Paper Preparation | প্রশ্নপত্র প্রস্তুতকরণ */
    "3.1": [500],  // a) Composing
    "3.2": [500],  // b) Photocopy & Supervision
    /* 4. Examination Invigilation Honorarium | পরীক্ষা পরিদর্শন- সম্মানী */
    "4.1": [750],  // a) Chief Invigilator
    "4.2": [600],  // b) Invigilator
    "4.3": [300],  // c) Officer
    "4.4": [250],  // d) Supporting Staff
    "4.5": [200],  // e) General Staff
    /* 5. Practical Examination (Honours / Master's) | ব্যবহারিক পরীক্ষা (স্নাতক(সম্মান)/ স্নাতকোত্তর) */
    "5.1": [400],  // a) Question Paper Setting
    "5.2": [100],  // b) Practical Report/Notebook/Final Print (Combined) (Course Teacher)
    "5.3": [150],  // c) Survey (Per Batch)
    "5.4": [2000],  // d) Examination Honorarium, Internal Examiner
    "5.5": [2000],  // d) Examination Honorarium, External Examiner
    "5.6": [600],  // d) Examination Honorarium, Technician Officer / Officer
    "5.7": [500],  // d) Examination Honorarium, Lab Technician
    "5.8": [450],  // d) Examination Honorarium, Lab Attendant / Office Assistant
    /* 6. Viva-Voce (Oral Examination) | মৌখিক পরীক্ষা */
    "6.1": [100, 1000],  // Examiner
    "6.2": [450],  // Officer
    "6.3": [400],  // Office Assistant
    "6.4": [300],  // Office Support Staff
    /* 7. Answer Script Evaluation (Per Script) | উত্তরপত্র মূল্যায়ন (প্রতিটি) */
    "7.1": [120, 1200],  // a) Honours (Undergraduate), Theoretical (2h)
    "7.2": [150, 1500],  // a) Honours (Undergraduate), Theoretical (3h)
    "7.3": [200, 2000],  // a) Honours (Undergraduate), Theoretical (4h)
    "7.4": [50],  // a) Honours (Undergraduate), Class Test/Mid-Term/Assignment (Max 3)
    "7.5": [50],  // a) Honours (Undergraduate), Presentation (Per Course)
    "7.6": [150, 1200],  // b) Master's (Postgraduate), Theoretical (2h)
    "7.7": [200, 1500],  // b) Master's (Postgraduate), Theoretical (3h)
    "7.8": [220, 2000],  // b) Master's (Postgraduate), Theoretical (4h)
    "7.9": [60],  // b) Master's (Postgraduate), Class Test/Mid-Term/Assignment (Max 3)
    "7.10": [60],  // b) Master's (Postgraduate), Presentation (Per Course)
    "7.11": [75],  // b) Master's (Postgraduate), Theoretical Mid-Term (1.5h)
    /* 8. Examination Committee Honorarium | পরীক্ষা কমিটির সম্মানী */
    "8.1": [4000],  // a) Chairman (Per Semester), 1st, 2nd, 3rd & 4th Year
    "8.2": [4500],  // a) Chairman (Per Semester), Master's
    "8.3": [2000],  // a) Chairman (Per Semester), Refreshment & Mobile Allowance
    "8.4": [2000],  // b) Member (Per Semester), 1st, 2nd, 3rd & 4th Year
    "8.5": [2500],  // b) Member (Per Semester), Master's
    /* 9. Tabulation (Per Member) | টেবুলেশন (প্রতি সদস্য) */
    "9.1": [80],  // a) Honours (1st, 2nd, 3rd & 4th Year)
    "9.2": [150],  // b) Master's (Postgraduate)
    "9.3": [100],  // c) Grade Sheet Preparation (1 Person)
    "9.4": [60],  // d) Grade Sheet Verification (Another Person)
    /* 10. Industrial Visit / Field Work / Attachment / Community & Agency Visit / Mapping | ইন্ডাস্ট্রিয়াল ভিজিট/ফিল্ড ওয়ার্ক/ইন্ডাস্ট্রিয়াল এটাচমেন্ট/কমিউনিটি ভিজিট/এজেন্সি ভিজিট/ফিল্ড ওয়ার্ক মেপিং) */
    "10.1": [40],  // Per student
    "10.2": [150],  // a) Supervisor
    "10.3": [150],  // b) Report Evaluation
    "10.4": [75],  // c) Presentation
    /* 11. Thesis / Honours (Undergraduate) | থিসিস/স্নাতক(সম্মান) */
    "11.1": [4000],  // a) Supervisor (Per Thesis)
    "11.2": [1000, 10000],  // b) Examiner (Per Student)
    "11.3": [100],  // c) Pre-Defense
    "11.4": [150],  // d) Final Defense
    /* 12. Practice Research / Project / Internship / Field Work | প্র্যাক্টিস রিচার্জ/প্রজেক্ট/ইন্টার্নশিপ/ফিল্ড কাম */
    "12.1": [2000],  // a) Supervisor (Per Practice Research/Project/Internship/Field Work)
    "12.2": [500],  // b) Examiner (Per Student)
    "12.3": [100],  // c) Pre-Defense
    "12.4": [150],  // d) Final Defense
    /* 13. Thesis / Master's (Postgraduate) | থিসিস/স্নাতকোত্তর(সম্মান) */
    "13.1": [5000],  // a) Supervisor (Per Thesis)
    "13.2": [3000],  // b) Co-Supervisor (Other University)
    "13.3": [1500],  // c) Examiner (Per Student)
    "13.4": [200],  // d) Pre-Defense
    "13.5": [200],  // e) Final Defense
    /* 14. Practice Research / Project / Internship / Field Work (Postgraduate) | প্র্যাক্টিস রিচার্জ/প্রজেক্ট/ইন্টার্নশিপ/ফিল্ড কাম */
    "14.1": [3000],  // a) Supervisor (Per Practice Research/Project/Internship/Field Work)
    "14.2": [1500],  // b) Co-Supervisor (Other University)
    "14.3": [200],  // c) Pre-Defense
    "14.4": [200],  // d) Final Defense
  }
};
