import { useAdvanced } from '../../hooks/useAdvanced';
import { useState } from 'react';

export function IclassSeStep({ advanced }: { advanced: ReturnType<typeof useAdvanced> }) {
  const [info, setInfo] = useState<null | { uid: string; atqa: string }>(null);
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

  const fetch = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await advanced.iclassSeInfo();
      setInfo({ uid: data.uid, atqa: data.atqa });
    } catch (e: any) {
      setError(getErrorMessage(e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '600px' }}>
      <h3>iCLASS SE/SEOS</h3>
      <div style={{ marginBottom: '12px' }}>
        <button onClick={fetch} disabled={loading}>
          {loading ? 'Querying…' : 'Read iCLASS SE/SEOS Tag'}
        </button>
      </div>

      {/* v4.23346: legbrute key recovery (disabled: missing required --epurse --macs1 --macs2 --pk) */}
      <div style={{ marginBottom: '12px' }}>
        <button onClick={() => run(advanced.iclassLegbrute, 'legbrute')} disabled={true}>
          Legbrute (key recovery)
        </button>
        <span style={{ color: 'var(--text-secondary)', fontSize: '12px', marginLeft: '8px' }}>
          Not available with cap11 client.
        </span>
      </div>

      {error && (<div style={{ color: 'var(--red-bright)', marginTop: '12px' }}>Error: {error}</div>)}
      {info && (
        <div style={{ marginTop: '16px', fontFamily: 'var(--font-mono)' }}>
          <div>UID: {info.uid}</div>
          <div>ATQA: {info.atqa}</div>
        </div>
      )}
      {output && (
        <div style={{ marginTop: '16px', fontFamily: 'var(--font-mono)', whiteSpace: 'pre-wrap', background: 'var(--bg-tertiary)', padding: '12px', borderRadius: '6px' }}>
          {output}
        </div>
      )}
    </div>
  );
}