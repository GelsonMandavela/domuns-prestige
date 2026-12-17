import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import './site.css'

const exampleJobs = [
  {
    title: 'Técnico de Recursos Humanos',
    company: 'Empresa parceira',
    location: 'Luanda',
    type: 'Tempo inteiro',
    category: 'Recursos Humanos',
  },
  {
    title: 'Assistente Administrativo',
    company: 'Empresa parceira',
    location: 'Benguela',
    type: 'Tempo inteiro',
    category: 'Administração',
  },
  {
    title: 'Analista de Dados Júnior',
    company: 'Empresa parceira',
    location: 'Luanda',
    type: 'Híbrido',
    category: 'Tecnologia',
  },
]

const services = [
  {
    icon: '01',
    title: 'Encontre oportunidades',
    description:
      'Descubra vagas alinhadas com a sua experiência e dê o próximo passo na sua carreira.',
    link: '#vagas',
    linkText: 'Explorar vagas',
  },
  {
    icon: '02',
    title: 'Desenvolva competências',
    description:
      'Prepare-se para novos desafios com formação prática orientada para o mercado.',
    link: '#formacao',
    linkText: 'Conhecer formação',
  },
  {
    icon: '03',
    title: 'Encontre talento',
    description:
      'Apoiamos organizações a identificar profissionais e a fortalecer as suas equipas.',
    link: '#empresas',
    linkText: 'Soluções para empresas',
  },
]

function Header() {
  return (
    <header className="site-header">
      <a className="site-brand" href="#inicio" aria-label="Domuns Prestige — início">
        <span className="site-brand-mark" aria-hidden="true">D</span>
        <span>Domuns<span className="site-brand-accent">Prestige</span></span>
      </a>

      <nav className="site-nav" aria-label="Navegação principal">
        <a href="#vagas">Vagas</a>
        <a href="#formacao">Formação</a>
        <a href="#empresas">Para empresas</a>
      </nav>

      <div className="site-header-actions">
        <Link className="site-login" to="/login">Entrar</Link>
        <Link className="site-button site-button-small" to="/app/nova_conta">Criar conta</Link>
      </div>
    </header>
  )
}

function Site() {
  const [search, setSearch] = useState('')
  const [location, setLocation] = useState('')
  const filteredJobs = useMemo(() => {
    const term = search.trim().toLocaleLowerCase()
    const place = location.trim().toLocaleLowerCase()
    if (!term && !place) return exampleJobs

    return exampleJobs.filter((job) =>
      (!term || `${job.title} ${job.company} ${job.location} ${job.category}`
        .toLocaleLowerCase()
        .includes(term)) &&
      (!place || job.location.toLocaleLowerCase().includes(place)),
    )
  }, [search, location])

  return (
    <div className="site-page">
      <Header />

      <main>
        <section className="site-hero" id="inicio">
          <div className="site-hero-copy">
            <p className="site-eyebrow"><span /> Talento que transforma</p>
            <h1>O próximo passo da sua carreira começa <span>aqui.</span></h1>
            <p className="site-hero-description">
              Ligamos pessoas a oportunidades e ajudamos empresas a construir
              equipas preparadas para o futuro.
            </p>
            <div className="site-hero-actions">
              <a className="site-button" href="#vagas">Encontrar oportunidades <span aria-hidden="true">↗</span></a>
              <a className="site-text-link" href="#empresas">Sou uma empresa</a>
            </div>
            <div className="site-hero-note">
              <span className="site-note-mark" aria-hidden="true">✦</span>
              <span>Carreiras, formação e talento num só lugar.</span>
            </div>
          </div>

          <div className="site-hero-art" aria-label="Ilustração abstrata de crescimento profissional" role="img">
            <div className="site-art-orbit site-art-orbit-one" />
            <div className="site-art-orbit site-art-orbit-two" />
            <div className="site-art-sun" />
            <div className="site-art-card site-art-card-top">
              <span className="site-art-card-icon">✦</span>
              <span><strong>Novos caminhos</strong><small>Começam com uma oportunidade</small></span>
            </div>
            <div className="site-art-person">
              <div className="site-person-head" />
              <div className="site-person-body" />
              <div className="site-person-arm" />
            </div>
            <div className="site-art-card site-art-card-bottom">
              <span className="site-art-check">✓</span>
              <span><strong>O seu talento</strong><small>Pronto para crescer</small></span>
            </div>
            <span className="site-art-spark site-art-spark-one">✳</span>
            <span className="site-art-spark site-art-spark-two">✦</span>
          </div>
        </section>

        <section className="site-search-section" aria-label="Pesquisar oportunidades">
          <form className="site-search" onSubmit={(event) => event.preventDefault()}>
            <label className="site-search-field">
              <span className="site-search-icon" aria-hidden="true">⌕</span>
              <span className="visually-hidden">Cargo, competência ou empresa</span>
              <input
                type="search"
                aria-label="Cargo, competência ou empresa"
                placeholder="Cargo, competência ou empresa"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>
            <label className="site-search-field site-location-field">
              <span className="site-search-icon" aria-hidden="true">⌖</span>
              <span className="visually-hidden">Localização</span>
              <input
                type="text"
                aria-label="Localização"
                placeholder="Localização"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
              />
            </label>
            <a className="site-button site-search-button" href="#vagas">Pesquisar vagas</a>
          </form>
          <p>Explore oportunidades de trabalho e formação em Angola.</p>
        </section>

        <section className="site-services site-section" aria-labelledby="services-title">
          <div className="site-section-heading">
            <div>
              <p className="site-eyebrow">Um espaço para crescer</p>
              <h2 id="services-title">Oportunidades para cada etapa.</h2>
            </div>
            <p className="site-heading-aside">
              Apoiamos profissionais e organizações a alcançar os seus objetivos.
            </p>
          </div>
          <div className="site-service-grid">
            {services.map((service) => (
              <article className="site-service-card" key={service.title}>
                <span className="site-service-number">{service.icon}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href={service.link}>{service.linkText} <span aria-hidden="true">→</span></a>
              </article>
            ))}
          </div>
        </section>

        <section className="site-jobs site-section" id="vagas" aria-labelledby="jobs-title">
          <div className="site-section-heading">
            <div>
              <p className="site-eyebrow">Oportunidades</p>
              <h2 id="jobs-title">Vagas em destaque</h2>
            </div>
            <span className="site-preview-label">Prévia da plataforma</span>
          </div>
          <p className="site-demo-note">
            Estas vagas são exemplos de apresentação; as oportunidades reais serão publicadas aqui.
          </p>
          <div className="site-job-list">
            {filteredJobs.length > 0 ? filteredJobs.map((job) => (
              <article className="site-job-card" key={job.title}>
                <div className="site-company-avatar" aria-hidden="true">{job.category.slice(0, 1)}</div>
                <div className="site-job-main">
                  <span className="site-job-category">{job.category}</span>
                  <h3>{job.title}</h3>
                  <p>{job.company} <span>·</span> {job.location}</p>
                </div>
                <span className="site-job-type">{job.type}</span>
                <Link className="site-job-arrow" to="/app/nova_conta" aria-label={`Criar conta para candidatar-se a ${job.title}`}>↗</Link>
              </article>
            )) : (
              <p className="site-empty-jobs">Não encontrámos exemplos para essa pesquisa. Experimente outro termo.</p>
            )}
          </div>
          <Link className="site-button site-button-outline" to="/app/nova_conta">Criar perfil de candidato <span aria-hidden="true">→</span></Link>
        </section>

        <section className="site-learning" id="formacao">
          <div className="site-learning-art" aria-hidden="true">
            <div className="site-learning-shape">
              <span className="site-learning-star">✳</span>
              <span className="site-learning-line" />
              <span className="site-learning-dot" />
            </div>
          </div>
          <div className="site-learning-copy">
            <p className="site-eyebrow">Aprender. Evoluir. Avançar.</p>
            <h2>Invista hoje nas competências de amanhã.</h2>
            <p>
              Formação profissional para quem quer crescer e para empresas que
              querem preparar as suas equipas.
            </p>
            <Link className="site-button" to="/app/nova_conta">Descobrir formação <span aria-hidden="true">↗</span></Link>
          </div>
        </section>

        <section className="site-company-cta" id="empresas">
          <div>
            <p className="site-eyebrow">Para organizações</p>
            <h2>Vamos encontrar o talento certo para a sua equipa.</h2>
          </div>
          <Link className="site-button site-button-light" to="/login">Fale connosco <span aria-hidden="true">↗</span></Link>
        </section>
      </main>

      <footer className="site-footer">
        <a className="site-brand site-footer-brand" href="#inicio">
          <span className="site-brand-mark" aria-hidden="true">D</span>
          <span>Domuns<span className="site-brand-accent">Prestige</span></span>
        </a>
        <p>Ligamos talento a novas possibilidades.</p>
        <span>© {new Date().getFullYear()} Domuns Prestige</span>
      </footer>
    </div>
  )
}

export default Site
