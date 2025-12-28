
// Paste the logic from converter.js here for testing
const vowels = {
    'அ': 'a', 'ஆ': 'aa', 'இ': 'i', 'ஈ': 'ii',
    'உ': 'u', 'ஊ': 'uu', 'எ': 'e', 'ஏ': 'ee',
    'ஐ': 'ai', 'ஒ': 'o', 'ஓ': 'oo', 'ஔ': 'au',
    'ஃ': 'ak'
};

const consonants = {
    'க': 'k', 'ங': 'ng', 'ச': 's', 'ஞ': 'nj', 'ட': 'd', 'ண': 'n',
    'த': 'dh', 'ந': 'n', 'ப': 'p', 'ம': 'm', 'ய': 'y', 'ர': 'r',
    'ல': 'l', 'வ': 'v', 'ழ': 'zh', 'ள': 'l', 'ற்': 'r', 'ன': 'n',
    'ஜ': 'j', 'ஷ': 'sh', 'ஸ': 's', 'ஹ': 'h'
};

const vowelSigns = {
    'ா': 'aa', 'ி': 'i', 'ீ': 'ii', 'ு': 'u', 'ூ': 'uu',
    'ெ': 'e', 'ே': 'ee', 'ை': 'ai', 'ொ': 'o', 'ோ': 'oo', 'ௌ': 'au'
};

const PULLI = '்';

function convertToTanglish(text) {
    let result = '';
    let i = 0;

    while (i < text.length) {
        const char = text[i];
        const nextChar = text[i + 1];

        if (vowels[char]) {
            result += vowels[char];
            i++;
            continue;
        }

        if (consonants[char]) {
            if (nextChar === PULLI) {
                result += consonants[char];
                i += 2;
            } else if (nextChar && vowelSigns[nextChar]) {
                result += consonants[char] + vowelSigns[nextChar];
                i += 2;
            } else {
                result += consonants[char] + 'a';
                i++;
            }
            continue;
        }

        result += char;
        i++;
    }
    return result;
}

// Test cases
const tests = [
    { input: 'வணக்கம்', expected: 'vanakkam' }, // v + a + n + a + k + k + a + m
    { input: 'தமிழ்', expected: 'dhamizh' }, // th -> dh in user map? No, 'த': 'dh'. So 'dhamizh'.
    { input: 'அம்மா', expected: 'ammaa' },
    { input: 'காகம்', expected: 'kaagam' }, // k + aa + k + a + m -> kaagam? 'க': 'k'. So 'kaakam'.
    { input: 'ஸ்ரீ', expected: 'srii' }
];

tests.forEach(test => {
    const output = convertToTanglish(test.input);
    console.log(`Input: ${test.input}`);
    console.log(`Output: ${output}`);
    console.log(`Expected: ${test.expected}`);
    console.log(`Pass: ${output === test.expected}`);
    console.log('---');
});
