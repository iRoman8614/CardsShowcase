import { useEffect } from 'react';
import styles from './Toast.module.css';

export default function Toast({ message, onClose }) {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 5000);

        return () => {
            clearTimeout(timer);
        };
    }, [onClose]);

    return (
        <div className={styles.toastContainer}>
            <p>{message}</p>
            <button onClick={onClose} className={styles.closeButton}>&times;</button>
        </div>
    );
}