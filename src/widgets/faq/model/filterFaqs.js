function normalizeFaqSearchText(text) {
  return text
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

export function filterFaqs(faqs, searchTerm) {
  const normalizedSearch = normalizeFaqSearchText(searchTerm)

  if (!normalizedSearch) {
    return faqs
  }

  return faqs.filter((faq) => {
    const question = normalizeFaqSearchText(faq.question)
    const answer = normalizeFaqSearchText(faq.answer)

    return question.includes(normalizedSearch) || answer.includes(normalizedSearch)
  })
}

export function hasFaqSearchValue(searchTerm) {
  return Boolean(normalizeFaqSearchText(searchTerm))
}
