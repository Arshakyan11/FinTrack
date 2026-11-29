import { useMemo, useState } from "react";
import styles from "./Faq.module.scss";
import { FintrackFaq, FintrackLetter } from "../../assets/images";
import { ChevronDown, ChevronUp, Headset, Mail, Search } from "lucide-react";
import {
  faqCategoryCounts,
  faqData,
  supportHighlightsData,
} from "../../data/manyData";
import type { FAQFilter, FAQItem } from "../../types/dataTypes";
import { Link } from "react-router";
import { ROUTES } from "../../routes/Route";
const Faq = () => {
  const [selectedLabel, setSelectedLabel] = useState<FAQFilter>("all");
  const [showingData, setShowingData] = useState<FAQItem[]>(faqData);
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);
  const [query, setQuery] = useState<string>("");

  return (
    <section className={styles.faqSec}>
      <div className={styles.container}>
        <div className={styles.faq}>
          <div className={styles.faqHeader}>
            <div className={styles.headerLeft}>
              <div className={styles.headerTitle}>
                <Headset size={24} />
                <span>Support Center</span>
              </div>
              <p className={styles.headerSubTitle}>
                Frequently Asked <span>Questions</span>
              </p>
              <p className={styles.headerDesc}>
                Find clear answers to common questions about FinTrack, its
                features and how to get the most out of it.
              </p>
              <form
                onSubmit={(e) => e.preventDefault()}
                className={styles.searchBox}
              >
                <Search size={20} />
                <input
                  type="search"
                  placeholder='Search for a question, e.g. "budget", "transactions", "account" ...'
                  value={query}
                  onChange={(e) => {
                    const inputValue = e.target.value.toLowerCase();
                    setSelectedLabel("all");
                    setQuery(e.target.value);
                    setShowingData(
                      faqData.filter(
                        (elm) =>
                          elm.question.toLowerCase().includes(inputValue) ||
                          elm.answer.toLowerCase().includes(inputValue),
                      ),
                    );
                  }}
                />
              </form>
            </div>
            <img
              src={FintrackFaq}
              alt="FAQ header image"
              className={styles.headerImg}
            />
          </div>
          <div className={styles.faqMainContent}>
            <div className={styles.supportItems}>
              {supportHighlightsData.map((each) => {
                const Icon = each.icon;
                return (
                  <div key={each.id} className={styles.eachItem}>
                    <span>
                      <Icon color="#16a34a" size={30} />
                    </span>
                    <div className={styles.eachItemTextBox}>
                      <p className={styles.textTitle}>{each.title}</p>
                      <p className={styles.textDesc}>{each.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className={styles.questions}>
              <ul className={styles.options}>
                {faqCategoryCounts.map((elm) => {
                  const Icon = elm.icon;
                  return (
                    <li
                      key={elm.id}
                      className={
                        selectedLabel === elm.id ? styles.activeLabel : ""
                      }
                      onClick={() => {
                        setSelectedLabel(elm.id);
                        setShowingData(
                          faqData.filter((each) =>
                            elm.id === "all" ? each : each.category === elm.id,
                          ),
                        );
                        setOpenQuestion(null);
                        setQuery("");
                      }}
                    >
                      <Icon size={20} />
                      <span>{elm.label}</span>
                      <span>({elm.count})</span>
                    </li>
                  );
                })}
              </ul>
              <div className={styles.questionBox}>
                {showingData.map((elm) => {
                  const Icon = elm.icon;
                  const isOpen = openQuestion === elm.id;
                  return (
                    <div
                      key={elm.id}
                      className={`${styles.eachQuest} ${isOpen ? styles.activeStyle : ""}`}
                    >
                      <button
                        type="button"
                        className={styles.questBtn}
                        onClick={() => setOpenQuestion(isOpen ? null : elm.id)}
                      >
                        <div className={styles.eachQuestBox}>
                          <Icon color="#16a34a" size={20} />
                          <span className={styles.questTitle}>
                            {elm.question}
                          </span>
                        </div>
                        {isOpen ? (
                          <ChevronUp
                            color="#16a34a"
                            className={styles.chevron}
                          />
                        ) : (
                          <ChevronDown
                            color="#16a34a"
                            className={styles.chevron}
                          />
                        )}
                      </button>
                      {isOpen && (
                        <div className={styles.questText}>
                          <p className={styles.questAnswer}>{elm.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
            <div className={styles.support}>
              <div className={styles.supportImage}>
                <img src={FintrackLetter} alt="Support letter illustration" />
              </div>
              <div className={styles.supportTextBox}>
                <div className={styles.supportText}>
                  <p>Still need help?</p>
                  <span>
                    Can't find the answer you're looking for? Our support team
                    is here to help you.
                  </span>
                </div>
                <Link to={ROUTES.HOME}>
                  <Mail color="white" />
                  <span>Contact Support</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faq;
