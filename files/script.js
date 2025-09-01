import http from 'k6/http';
import { sleep } from 'k6';
import { Trend } from 'k6/metrics'; // Import the Trend metric

// Create a new Trend metric to store our request durations
const shortenRequestDuration = new Trend('shorten_req_duration');

export const options = {
  // Define the workload
    stages: [
        { duration: '30s', target: 20 }, // Ramp up to 20 virtual users over 30s
        { duration: '1m', target: 20 },  // Stay at 20 users for 1 minute
        { duration: '10s', target: 0 },  // Ramp down to 0 users
    ],
};

export default function () {
    const url = 'http://10.0.0.100/shorten'; // The endpoint on your load balancer
    const payload = {
    // The data we are sending, k6 handles the formatting
    url: `https://www.google.com/?query=${Math.random()}`, // Add random data to avoid any server-side caching
};

  // Send the POST request
    const res = http.post(url, payload);

  // Add the duration of the request to our Trend metric
    shortenRequestDuration.add(res.timings.duration);

    sleep(1);
}