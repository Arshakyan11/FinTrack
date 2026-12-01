import { Link } from "react-router";
import SiteLogo from "../SiteLogo/SiteLogo";
import styles from "./Footer.module.scss";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { ROUTES } from "../../routes/Route";
import { Leaf, Mail, Send } from "lucide-react";
const Footer = () => {
  return (
    <footer>
      <div className={styles.container}>
        <div className={styles.topSection}>
          <div className={styles.projectDesc}>
            <SiteLogo />
            <p>
              A simple and powerful way to manage your money, build budgets,
              track goals, and grow your financial future.
            </p>
            <div className={styles.links}>
              <a
                href={"https://github.com/Arshakyan11"}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub size={26} />
              </a>
              <a
                href={"https://linkedin.com/in/erikarshakyan"}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedin size={26} />
              </a>
            </div>
          </div>
          <div className={styles.footerColumn}>
            <h4>Product</h4>
            <ul>
              <li>
                <Link to={`${ROUTES.HOME}/#features`}>Features</Link>
              </li>
              <li>
                <Link to={`${ROUTES.HOME}/#how-it-works`}>How It Works</Link>
              </li>
              <li>
                <Link to={ROUTES.FAQ}>FAQ</Link>
              </li>
              <li>
                <Link to={ROUTES.FAQ}>FAQ</Link>
              </li>
            </ul>
          </div>
          <div className={styles.footerColumn}>
            <h4>Product</h4>
            <ul>
              <li>
                <Link to={`${ROUTES.HOME}/#features`}>Features</Link>
              </li>
              <li>
                <Link to={`${ROUTES.HOME}/#how-it-works`}>How It Works</Link>
              </li>
              <li>
                <Link to={ROUTES.FAQ}>FAQ</Link>
              </li>
              <li>
                <Link to={ROUTES.FAQ}>FAQ</Link>
              </li>
            </ul>
          </div>
          <div className={styles.footerColumn}>
            <h4>Product</h4>
            <ul>
              <li>
                <Link to={`${ROUTES.HOME}/#features`}>Features</Link>
              </li>
              <li>
                <Link to={`${ROUTES.HOME}/#how-it-works`}>How It Works</Link>
              </li>
              <li>
                <Link to={ROUTES.FAQ}>FAQ</Link>
              </li>
              <li>
                <Link to={ROUTES.FAQ}>FAQ</Link>
              </li>
            </ul>
          </div>
          <div className={styles.notification}>
            <div className={styles.notifTopBox}>
              <span className={styles.mailIcon}>
                <Mail size={30} color={"#08752f"} />
              </span>
              <div className={styles.notifTopText}>
                <p>Stay in the loop</p>
                <span>
                  Get the latest updates, tips, and financial insights from
                  FinTrack.
                </span>
              </div>
            </div>
            <form action="">
              <input type="email" placeholder="Enter Your Email" />
              <button type="submit">
                <Send size={30} color="white" />
              </button>
            </form>
          </div>
        </div>
        <div className={styles.bottomSection}>
          <p>&copy; 2026 FinTrack. All rights reserved.</p>
          <div className={styles.bottomFooterText}>
            <Leaf size={24} color={"#08752f"} />
            <span>Take control of your finances today.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
