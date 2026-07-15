/**
 * FAANG-Level JavaScript: sessionStorage API
 * 
 * sessionStorage টেম্পোরারি (অস্থায়ী) ডেটা সেভ করার জন্য ব্যবহৃত হয়, 
 * যা ট্যাব বা উইন্ডো বন্ধ করলেই মুছে যায়।
 */

// মাল্টি-স্টেপ ফর্ম (Multi-step Form) এর ডেটা সেভ করার উদাহরণ
const WizardData = {
    saveStepData: (stepName, data) => {
        try {
            // sessionStorage এ সেভ করা (current tab only)
            sessionStorage.setItem(`wizard_step_${stepName}`, JSON.stringify(data));
            console.log(`Saved step: ${stepName}`);
        } catch (e) {
            console.error("Storage full or unavailable");
        }
    },
    
    getStepData: (stepName) => {
        const data = sessionStorage.getItem(`wizard_step_${stepName}`);
        return data ? JSON.parse(data) : null;
    },
    
    clearWizard: () => {
        // শুধুমাত্র উইজার্ডের ডেটা রিমুভ করা
        Object.keys(sessionStorage).forEach(key => {
            if (key.startsWith("wizard_step_")) {
                sessionStorage.removeItem(key);
            }
        });
        console.log("Wizard data cleared.");
    }
};

// ব্যবহার:
// WizardData.saveStepData("personalInfo", { name: "John", age: 30 });
// console.log(WizardData.getStepData("personalInfo"));
