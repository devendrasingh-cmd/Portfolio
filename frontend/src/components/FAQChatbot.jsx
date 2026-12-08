import { useState } from "react";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";
import "./FAQChatbot.css";

const faqs = [
  {
    question: "Who is Devendra?",
    answer: "I'm Devendra Kumar Singh, a Computer Science graduate focused on DevOps engineering, cloud computing and infrastructure automation."
  },
  {
    question: "What are your technical skills?",
    answer: "My skills include Microsoft Azure, Docker, Kubernetes, Linux, GitHub Actions, Jenkins, Terraform, Nginx, MongoDB, Networking and PowerShell."
  },
  {
    question: "Tell me about your projects.",
    answer: "My projects include Azure VM Deployment, Kubernetes Deployment, LeadFlow AI CI/CD and Nginx Reverse Proxy."
  },
  {
    question: "What is your educational background?",
    answer: "I completed B.Tech in Computer Science & Engineering from Institute of Technology and Management, Gida (2022–2026)."
  },
  {
    question: "Are you available for opportunities?",
    answer: "Yes! I'm open to DevOps, cloud and infrastructure opportunities."
  },
  {
    question: "How can I contact Devendra?",
    answer: "You can contact me directly through email at ajjuxpro@gmail.com."
  },
  {
    question: "Where can I see your GitHub?",
    answer: "Explore my projects and repositories on GitHub.",
    link: "https://github.com/devendrasingh-cmd"
  }
];

export default function FAQChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedFaq, setSelectedFaq] = useState(null);

  return (
    <div className="faq-widget">
      {isOpen && (
        <section className="faq-window" aria-label="Portfolio FAQ chatbot">
          <div className="faq-header">
            <div className="faq-avatar"><Bot size={22} /></div>
            <div className="faq-header-text">
              <h3>Devendra's Assistant</h3>
              <span><i /> Online · FAQ Assistant</span>
            </div>
            <button className="faq-close" onClick={() => setIsOpen(false)} aria-label="Close chatbot">
              <X size={20} />
            </button>
          </div>

          <div className="faq-body">
            <div className="faq-message bot-message">
              <Bot size={17} />
              <div>
                Hi! Welcome to Devendra's portfolio.
                <br />
                Choose a question below to know more!
              </div>
            </div>

            {selectedFaq && (
              <>
                <div className="faq-message user-message">
                  <User size={16} />
                  {selectedFaq.question}
                </div>
                <div className="faq-message bot-message">
                  <Bot size={17} />
                  <div>
                    {selectedFaq.answer}
                    {selectedFaq.link && (
                      <a className="faq-answer-link" href={selectedFaq.link} target="_blank" rel="noreferrer">
                        Visit GitHub
                      </a>
                    )}
                  </div>
                </div>
              </>
            )}

            <p className="faq-prompt">Frequently asked questions</p>
            <div className="faq-options">
              {faqs.map((faq) => (
                <button key={faq.question} onClick={() => setSelectedFaq(faq)}>
                  {faq.question}
                </button>
              ))}
            </div>
          </div>

          <div className="faq-footer">
            <Send size={14} />
            <span>Select a question to get an instant answer</span>
          </div>
        </section>
      )}

      <button
        className="faq-launcher"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? "Close FAQ chatbot" : "Open FAQ chatbot"}
        aria-expanded={isOpen}
      >
        {isOpen ? <X size={25} /> : <MessageCircle size={25} />}
      </button>
    </div>
  );
}
