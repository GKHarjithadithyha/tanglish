document.addEventListener('DOMContentLoaded', () => {
    const tamilInput = document.getElementById('tamilInput');
    const tanglishOutput = document.getElementById('tanglishOutput');
    const convertBtn = document.getElementById('convertBtn');

    // ===============================
    // Tamil Unicode → Tanglish Mapping
    // Unicode-correct structure
    // ===============================

    // 1. Uyir (Independent vowels)
    const vowels = {
        'அ': 'a', 'ஆ': 'aa', 'இ': 'i', 'ஈ': 'ii',
        'உ': 'u', 'ஊ': 'uu', 'எ': 'e', 'ஏ': 'ee',
        'ஐ': 'ai', 'ஒ': 'o', 'ஓ': 'oo', 'ஔ': 'au',
        'ஃ': 'ak'
    };

    // 2. Mei (Base consonants – no inherent vowel)
    const consonants = {
        'க': 'k', 'ங': 'ng', 'ச': 's', 'ஞ': 'nj',
        'ட': 't', 'ண': 'n', 'த': 'th', 'ந': 'n',
        'ப': 'p', 'ம': 'm', 'ய': 'y', 'ர': 'r',
        'ல': 'l', 'வ': 'v', 'ழ': 'zh', 'ள': 'l',
        'ற': 'r', 'ன': 'n',
        // Grantha letters
        'ஜ': 'j', 'ஷ': 'sh', 'ஸ': 's', 'ஹ': 'h'
    };

    // 3. Vowel signs (Dependent – create 216 Uyir–Mei forms)
    const vowelSigns = {
        'ா': 'aa',
        'ி': 'i',
        'ீ': 'ii',
        'ு': 'u',
        'ூ': 'uu',
        'ெ': 'e',
        'ே': 'ee',
        'ை': 'ai',
        'ொ': 'o',
        'ோ': 'oo',
        'ௌ': 'au'
    };

    // 4. Pulli (Virama – pure consonant)
    const PULLI = '்';

    function convertToTanglish(text) {
        let result = '';
        let i = 0;

        while (i < text.length) {
            const char = text[i];
            const nextChar = text[i + 1];

            // 1. Check for Independent Vowels
            if (vowels[char]) {
                result += vowels[char];
                i++;
                continue;
            }

            // 2. Check for Consonants
            if (consonants[char]) {
                // Check next character for Vowel Sign or Pulli
                if (nextChar === PULLI) {
                    // Pure consonant (Mei)
                    result += consonants[char];
                    i += 2; // Skip consonant and pulli
                } else if (nextChar && vowelSigns[nextChar]) {
                    // Uyir-Mei with specific vowel
                    result += consonants[char] + vowelSigns[nextChar];
                    i += 2; // Skip consonant and vowel sign
                } else {
                    // Uyir-Mei with inherent 'a' (Agaram)
                    result += consonants[char] + 'a';
                    i++; // Skip just the consonant
                }
                continue;
            }

            // 3. Handle other characters (spaces, punctuation, etc.)
            result += char;
            i++;
        }
        return result;
    }

    // Real-time conversion
    if (tamilInput) {
        tamilInput.addEventListener('input', () => {
            const text = tamilInput.value;
            const convertedText = convertToTanglish(text);
            if (tanglishOutput) tanglishOutput.value = convertedText;
        });
    }

    // Manual conversion (e.g. for mobile button)
    if (convertBtn) {
        convertBtn.addEventListener('click', () => {
            const text = tamilInput.value;
            const convertedText = convertToTanglish(text);
            if (tanglishOutput) tanglishOutput.value = convertedText;
        });
    }
});
