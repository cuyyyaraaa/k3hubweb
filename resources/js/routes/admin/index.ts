import articles from './articles'
import users from './users'
import regulations from './regulations'
import sniStandards from './sni-standards'
import skkniStandards from './skkni-standards'
import routinePrograms from './routine-programs'
import routineEvents from './routine-events'
import categories from './categories'
import tags from './tags'
import faqs from './faqs'
import helpGuides from './help-guides'
import contactMessages from './contact-messages'
import auditLogs from './audit-logs'

const admin = {
    articles: Object.assign(articles, articles),
    users: Object.assign(users, users),
    regulations: Object.assign(regulations, regulations),
    sniStandards: Object.assign(sniStandards, sniStandards),
    skkniStandards: Object.assign(skkniStandards, skkniStandards),
    routinePrograms: Object.assign(routinePrograms, routinePrograms),
    routineEvents: Object.assign(routineEvents, routineEvents),
    categories: Object.assign(categories, categories),
    tags: Object.assign(tags, tags),
    faqs: Object.assign(faqs, faqs),
    helpGuides: Object.assign(helpGuides, helpGuides),
    contactMessages: Object.assign(contactMessages, contactMessages),
    auditLogs: Object.assign(auditLogs, auditLogs),
}

export default admin