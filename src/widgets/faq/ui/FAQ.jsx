import { useMemo, useState } from 'react'
import { faqs } from '../../../entities'
import { AccordionItem } from '../../../features'
import { InputField, SectionTitle } from '../../../shared'
import { filterFaqs, hasFaqSearchValue } from '../model/filterFaqs'
import styles from './FAQ.module.css'

function FAQ() {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredFaqs = useMemo(() => filterFaqs(faqs, searchTerm), [searchTerm])
  const hasSearchValue = hasFaqSearchValue(searchTerm)

  return (
    <section id="faq" className={`container sectionSpacing ${styles.section}`}>
      <SectionTitle kicker="FAQ" title="Perguntas frequentes" />

      <div className={styles.searchArea}>
        <InputField label="Buscar dúvida" id="faq-search">
          <input
            id="faq-search"
            type="text"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Digite uma palavra-chave"
          />
        </InputField>

        {hasSearchValue ? (
          <button type="button" className={styles.clearButton} onClick={() => setSearchTerm('')}>
            Limpar busca
          </button>
        ) : null}
      </div>

      <p className={styles.counter}>
        Mostrando {filteredFaqs.length} de {faqs.length} dúvidas
      </p>

      {filteredFaqs.length === 0 ? <p className={styles.empty}>Nenhuma dúvida encontrada</p> : null}

      <div className={styles.list}>
        {filteredFaqs.map((faq) => (
          <AccordionItem key={faq.question} question={faq.question} answer={faq.answer} />
        ))}
      </div>
    </section>
  )
}

export default FAQ
