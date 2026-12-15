import type { Credential } from '../content/founder';
import styles from './CredentialList.module.css';

export function CredentialList({ credentials }: { credentials: readonly Credential[] }) {
  return (
    <ul className={styles.list}>
      {credentials.map((credential) => (
        <li key={credential.label} className={styles.item}>
          {credential.label}
        </li>
      ))}
    </ul>
  );
}
