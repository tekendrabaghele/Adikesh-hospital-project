import test from 'node:test';
import assert from 'node:assert/strict';
import { CircuitBreaker } from '../lib/circuit-breaker';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

test('CircuitBreaker - Concurrency limits', async () => {
  const breaker = new CircuitBreaker('Test-DB', {
    failureThreshold: 3,
    requestTimeoutMs: 100,
    resetTimeoutMs: 1000,
    maxConcurrent: 2,
  });

  let concurrentErrors = 0;
  const slowFn = () => delay(50);
  const calls = [];
  
  // Launch 3 concurrent requests, max is 2
  for (let i = 0; i < 3; i++) {
    calls.push(
      breaker.execute(slowFn).catch(e => {
        if (e.message.includes('Concurrency limit')) concurrentErrors++;
      })
    );
  }
  
  await Promise.all(calls);
  assert.equal(concurrentErrors, 1, 'Exactly one request should hit the concurrency limit');
});

test('CircuitBreaker - Timeouts and Tripping', async () => {
  const breaker = new CircuitBreaker('Test-DB', {
    failureThreshold: 2, // open after 2 failures
    requestTimeoutMs: 10,
    resetTimeoutMs: 50,
    maxConcurrent: 10,
  });

  // Call 1: Timeout
  await assert.rejects(
    breaker.execute(() => delay(50)),
    /timed out/
  );

  // Call 2: Timeout (trips the breaker)
  await assert.rejects(
    breaker.execute(() => delay(50)),
    /timed out/
  );

  assert.equal(breaker.getState(), 'OPEN');

  // Call 3: Fast-fail (should not take 50ms)
  const start = Date.now();
  await assert.rejects(
    breaker.execute(() => delay(50)),
    /Fast-failing/
  );
  assert.ok(Date.now() - start < 10, 'Should fast-fail immediately');

  // Recovery: wait for resetTimeoutMs
  await delay(60);
  
  // Call 4: Should succeed and close the circuit
  const result = await breaker.execute(async () => 'success');
  assert.equal(result, 'success');
  assert.equal(breaker.getState(), 'CLOSED');
});
