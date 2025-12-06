// 1. القاموس الذكي: أسماء شائعة بترجمتها الصحيحة (يمكنك إضافة المزيد هنا)
const commonNames = {
    "محمد": "Mohammed",
    "أحمد": "Ahmed",
    "يوسف": "Yousef",
    "عبدالله": "Abdullah",
    "عبد الله": "Abdullah",
    "مريم": "Maryam",
    "فاطمة": "Fatima",
    "علي": "Ali",
    "عمر": "Omar",
    "سارة": "Sarah",
    "نور": "Noor",
    "خالد": "Khalid",
    "إبراهيم": "Ibrahim",
    "سعد": "Saad"
};

// 2. جدول التحويل الحرفي لباقي الأسماء
const transliterationMap = {
    'ا': 'A', 'أ': 'A', 'إ': 'E', 'آ': 'A',
    'ب': 'B', 'ت': 'T', 'ة': 'a', 'ث': 'Th',
    'ج': 'J', 'ح': 'H', 'خ': 'Kh', 'د': 'D',
    'ذ': 'Dh', 'ر': 'R', 'ز': 'Z', 'س': 'S',
    'ش': 'Sh', 'ص': 'S', 'ض': 'D', 'ط': 'T',
    'ظ': 'Z', 'ع': 'A', 'غ': 'Gh', 'ف': 'F',
    'ق': 'Q', 'ك': 'K', 'ل': 'L', 'م': 'M',
    'ن': 'N', 'ه': 'H', 'و': 'W', 'ؤ': 'U',
    'ي': 'Y', 'ئ': 'Y', 'ى': 'A',
    'َ': '', 'ُ': '', 'ِ': '', 'ْ': '', ' ': ' ', '-': '-'
};

const inputField = document.getElementById('arabicNameInput');
const convertButton = document.getElementById('convertButton');
const outputParagraph = document.getElementById('englishNameOutput');
const copyButton = document.getElementById('copyButton');

function convertNameToEnglish() {
    let arabicName = inputField.value.trim();

    if (arabicName === "") {
        outputParagraph.textContent = "...";
        return;
    }

    // الخطوة 1: الفحص في القاموس الذكي أولاً
    if (commonNames[arabicName]) {
        outputParagraph.textContent = commonNames[arabicName];
        return;
    }

    // الخطوة 2: إذا لم يكن الاسم في القاموس، قم بالتحويل الحرفي
    arabicName = arabicName.toLowerCase();
    let englishName = '';

    for (let i = 0; i < arabicName.length; i++) {
        const char = arabicName[i];
        
        // معالجة ذكية لـ "ال" التعريف
        if (char === 'ا' && arabicName[i+1] === 'ل' && i === 0) {
            englishName += "Al-";
            i++; 
            continue;
        }

        let transliteratedChar = transliterationMap[char];

        if (transliteratedChar !== undefined) {
            if (i === 0 || englishName.endsWith(' ') || englishName.endsWith('-')) {
                englishName += transliteratedChar.toUpperCase();
            } else {
                englishName += transliteratedChar.toLowerCase();
            }
        } else {
            englishName += char;
        }
    }

    outputParagraph.textContent = englishName;
}

// تشغيل التحويل عند الضغط
convertButton.addEventListener('click', convertNameToEnglish);
inputField.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') convertNameToEnglish();
});

// 3. برمجة زر النسخ
copyButton.addEventListener('click', function() {
    const textToCopy = outputParagraph.textContent;
    
    if (textToCopy && textToCopy !== "...") {
        navigator.clipboard.writeText(textToCopy).then(() => {
            // تغيير نص الزر مؤقتاً لتنبيه المستخدم
            const originalText = copyButton.textContent;
            copyButton.textContent = "تم النسخ! ✅";
            copyButton.style.backgroundColor = "#28a745"; // لون أخضر للتأكيد
            
            setTimeout(() => {
                copyButton.textContent = originalText;
                copyButton.style.backgroundColor = "#6c757d"; // العودة للون الأصلي
            }, 2000);
        });
    }
});