import { AiOutlineLoading } from 'react-icons/ai';
import styles from './Loading.module.css';

export const Loading = () => (
  <section className={styles.loading} role="status" title="načítání">
    <AiOutlineLoading className={styles.wheel} />
  </section>
);
