import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.container}`}>
                <div className={styles.brand}>
                    <div className={styles.brandName}>Shoaib Hassan</div>
                    <div className={styles.brandTagline}>Google Ads &amp; Meta Ads Specialist</div>
                </div>
                <div className={styles.linkGroups}>
                    <div className={styles.linkGroup}>
                        <div className={styles.groupLabel}>Navigation</div>
                        <div className={styles.links}>
                            <Link href="/" className={styles.link}>Home</Link>
                            <Link href="/about" className={styles.link}>About Me</Link>
                            <Link href="/book" className={styles.link}>Book a Call</Link>
                        </div>
                    </div>
                    <div className={styles.linkGroup}>
                        <div className={styles.groupLabel}>Connect</div>
                        <div className={styles.links}>
                            <a href="https://www.upwork.com/freelancers/shoaibhassan" target="_blank" rel="noopener noreferrer" className={styles.link}>Upwork</a>
                            <a href="https://www.linkedin.com/in/shoaibhassank" target="_blank" rel="noopener noreferrer" className={styles.link}>LinkedIn</a>
                            <a href="mailto:shoaib.hb28@gmail.com" className={styles.link}>Email</a>
                        </div>
                    </div>
                </div>
            </div>
            <div className={`container ${styles.bottom}`}>
                &copy; {new Date().getFullYear()} Shoaib Hassan. All rights reserved.
            </div>
        </footer>
    );
}
