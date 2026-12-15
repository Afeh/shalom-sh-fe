import type { TrainingCountry } from '../content/founder';
import { Reveal } from './Reveal';
import styles from './CountryList.module.css';

export function CountryList({ countries }: { countries: readonly TrainingCountry[] }) {
  return (
    <ul className={styles.grid}>
      {countries.map((country, index) => (
        <Reveal as="li" key={country.country} delay={index * 90}>
          <h3 className={styles.country}>{country.country}</h3>
          {country.items.map((item) => (
            <p key={item} className={styles.item}>
              {item}
            </p>
          ))}
        </Reveal>
      ))}
    </ul>
  );
}
