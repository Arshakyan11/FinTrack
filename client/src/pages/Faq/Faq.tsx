import { useMemo, useState } from "react";
import styles from "./Faq.module.scss";
import { FintrackFaq, FintrackLetter } from "../../assets/images";
import {
  ChevronDown,
  ChevronUp,
  Headset,
  Mail,
  Search,
  SearchX,
} from "lucide-react";
import {
  faqCategories,
  faqData,
  supportHighlightsData,
} from "../../data/manyData";
import type { FAQFilter } from "../../types/dataTypes";
import { Link } from "react-router";
import { ROUTES } from "../../routes/Route";
const Faq = () => {
  const [selectedLabel, setSelectedLabel] = useState<FAQFilter>("all");
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);
  const [query, setQuery] = useState<string>("");

  const matchingQuestions = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return faqData.filter(
      (item) =>
        item.question.toLowerCase().includes(normalizedQuery) ||
        item.answer.toLowerCase().includes(normalizedQuery),
    );
  }, [query]);

  const filteredData = useMemo(() => {
    return matchingQuestions.filter(
      (item) => selectedLabel === "all" || item.category === selectedLabel,
    );
  }, [matchingQuestions, selectedLabel]);

  const dynamicCategoryCounts = useMemo(() => {
    return faqCategories.map((category) => ({
      ...category,
      count:
        category.id === "all"
          ? matchingQuestions.length
          : matchingQuestions.filter((item) => item.category === category.id)
              .length,
    }));
  }, [matchingQuestions]);

  const hasSearchQuery = query.trim().length > 0;
  const hasSelectedCategory = selectedLabel !== "all";
  const selectedCategory = faqCategories.find(
    (category) => category.id === selectedLabel,
  );
  const emptyStateTitle =
    matchingQuestions.length === 0
      ? "No matching questions found"
      : `No questions in ${selectedCategory?.label} match your search`;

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
                    setQuery(e.target.value);
                    setOpenQuestion(null);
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
                {dynamicCategoryCounts.map((elm) => {
                  const Icon = elm.icon;
                  return (
                    <li
                      key={elm.id}
                      className={
                        selectedLabel === elm.id ? styles.activeLabel : ""
                      }
                      onClick={() => {
                        setSelectedLabel(elm.id);
                        setOpenQuestion(null);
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
                {filteredData.map((elm) => {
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
                {hasSearchQuery && filteredData.length === 0 && (
                  <div className={styles.notFound}>
                    <SearchX size={65} color="#16a34a" />

                    <h3>{emptyStateTitle}</h3>

                    <p className={styles.emptyDescription}>
                      {matchingQuestions.length === 0 ? (
                        <>
                          We couldn't find any questions matching "
                          <span className={styles.searchTerm}>
                            {query.trim()}
                          </span>
                          ". Try another keyword or clear your search.
                        </>
                      ) : (
                        <>
                          We found questions matching "
                          <span className={styles.searchTerm}>
                            {query.trim()}
                          </span>
                          ", but none belong to {selectedCategory?.label}. Try
                          another keyword or select a different category.
                        </>
                      )}
                    </p>

                    <div className={styles.emptyActions}>
                      <button
                        className={styles.clearSearch}
                        type="button"
                        onClick={() => {
                          setQuery("");
                          setOpenQuestion(null);
                        }}
                      >
                        Clear Search
                      </button>

                      {hasSelectedCategory && (
                        <button
                          className={styles.browseAll}
                          type="button"
                          onClick={() => {
                            setSelectedLabel("all");
                            setQuery("");
                            setOpenQuestion(null);
                          }}
                        >
                          Browse All Questions
                        </button>
                      )}
                    </div>
                  </div>
                )}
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
