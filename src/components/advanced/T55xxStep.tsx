import { useAdvanced } from '../../hooks/useAdvanced';
import { useState } from 'react';

export function T55xxStep({ advanced }: { advanced: ReturnType<typeof useAdvanced> }) {
  const [output, setOutput] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getErrorMessage = (e: any): string => {
    if (typeof e === 'string') return e;
    if (e && typeof e === 'object') {
      const val = Object.values(e)[0];
      return typeof val === 'string' ? val : JSON.stringify(e);
    }
    return String(e);
  };

  const run = async (fn: () => Promise<string>, label: string) => {
    setLoading(true);
    setError(null);
    setOutput(null);
    try {
      const result = await fn();
      setOutput(`=== ${label} ===\n${result}`);
    } catch (e: any) {
      setError(getErrorMessage(e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '600px' }}>
      <h3>LF T55xx</h3>
      <p style={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '12px' }}>
        LF T55xx v4.23346: additional commands (set config / chk pwds / dangerraw / wakeup)
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
        <button onClick={() => run(advanced.lfT55xxSetConfig, 'set config')} disabled={loading}>Set config</button>
        <button onClick={() => run(advanced.lfT55xxChkPwds, 'chk pwds')} disabled={loading}>Chk pwds</button>
        <button onClick={() => run(advanced.lfT55xxDangerraw, 'dangerraw')} disabled={true}>Dangerraw (not available with cap11 client)</button>
        <button onClick={() => run(advanced.lfT55xxWakeup, 'wakeup')} disabled={loading}>Wakeup</button>
      </div>
      {error && (<div style={{ color: 'var(--red-bright)', marginTop: '12px' }}>Error: {error}</div>)}
      {output && (
        <div style={{ marginTop: '16px', fontFamily: 'var(--font-mono)', whiteSpace: 'pre-wrap', background: 'var(--bg-tertiary)', padding: '12px', borderRadius: '6px' }}>
          {output}
        </div>
      )}
    </div>
  );
}