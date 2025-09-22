import http from 'k6/http';
import { check, sleep } from 'k6';
import { Trend } from 'k6/metrics';

// --- Metrics for each scenario ---
const writeUniqueDuration = new Trend('write_unique_duration');
const writeDuplicateDuration = new Trend('write_duplicate_duration');
const readUniqueDuration = new Trend('read_unique_duration');
const readDuplicateDuration = new Trend('read_duplicate_duration');

// --- Test Data ---
const BASE_URL = 'http://10.0.0.100';
const DUPLICATE_URL_TO_TEST = 'https://www.duplicate-test.com';
let duplicateShortCode = null; // Will hold the short code for our duplicate URL

// --- Setup Function (runs once before all tests) ---
export function setup() {
    console.log('--- Setting up test data ---');
    const uniqueUrlsForSetup = [];
    for (let i = 0; i < 20; i++) {
        uniqueUrlsForSetup.push(`https://www.unique-setup-url-${i}.com`);
    }

    // Create one entry for the duplicate URL and get its short code
    const res = http.post(`${BASE_URL}/shorten`, { url: DUPLICATE_URL_TO_TEST });
    duplicateShortCode = res.json().short_url.substring(1);

    // Pre-populate some unique URLs
    const uniqueShortCodes = uniqueUrlsForSetup.map(url => {
        const res = http.post(`${BASE_URL}/shorten`, { url: url });
        return {
        code: res.json().short_url.substring(1),
        original: url,
        };
    });
    
    console.log('--- Setup complete ---');
    return { uniqueShortCodes: uniqueShortCodes };
}

// --- Scenarios Configuration ---
export const options = {
    scenarios: {
        writeUnique: {
        exec: 'execWriteUnique',
        executor: 'ramping-vus',
        stages: [{ duration: '20s', target: 5 }],
        },
        writeDuplicate: {
        exec: 'execWriteDuplicate',
        executor: 'ramping-vus',
        stages: [{ duration: '20s', target: 5 }],
        startTime: '25s',
        },
        readUnique: {
        exec: 'execReadUnique',
        executor: 'ramping-vus',
        stages: [{ duration: '20s', target: 5 }],
        startTime: '50s',
        },
        readDuplicate: {
        exec: 'execReadDuplicate',
        executor: 'ramping-vus',
        stages: [{ duration: '20s', target: 5 }],
        startTime: '75s',
        },
    },
};

// --- Execution Functions ---

// 1. Write Unique: Creates a new URL every time
export function execWriteUnique() {
    const payload = { url: `https://www.unique-url-${Math.random()}.com` };
    const res = http.post(`${BASE_URL}/shorten`, payload);
    writeUniqueDuration.add(res.timings.duration);
    check(res, { 'write unique status is 200': (r) => r.status === 200 });
    sleep(1);
}

// 2. Write Duplicate: Tries to create the same URL every time
export function execWriteDuplicate() {
    const payload = { url: DUPLICATE_URL_TO_TEST };
    const res = http.post(`${BASE_URL}/shorten`, payload);
    writeDuplicateDuration.add(res.timings.duration);
    check(res, {
        'write duplicate status is 200': (r) => r.status === 200,
        'write duplicate returns correct code': (r) => r.json().short_url.substring(1) === duplicateShortCode,
    });
    sleep(1);
}

// 3. Read Unique: Redirects from various pre-made URLs
export function execReadUnique(data) {
    const testData = data.uniqueShortCodes[Math.floor(Math.random() * data.uniqueShortCodes.length)];
    const res = http.get(`${BASE_URL}/${testData.code}`);
    readUniqueDuration.add(res.timings.duration);
    check(res, {
        'read unique status is 302': (r) => r.status === 302,
        'read unique redirects correctly': (r) => r.headers['Location'] === testData.original,
    });
    sleep(1);
}

// 4. Read Duplicate: Redirects from the same URL every time
export function execReadDuplicate() {
    const res = http.get(`${BASE_URL}/${duplicateShortCode}`);
    readDuplicateDuration.add(res.timings.duration);
    check(res, {
        'read duplicate status is 302': (r) => r.status === 302,
        'read duplicate redirects correctly': (r) => r.headers['Location'] === DUPLICATE_URL_TO_TEST,
    });
    sleep(1);
}