import { Link } from 'react-router'
import { formatTournamentDates } from '../util/date_util'

const resolveBadge = (tournament, isPublic) => {
  const { cancelled, premium, premiumPayDate, test } = tournament
  if (cancelled) return { level: 0, text: 'Peruttu' }
  if (isPublic) return
  if (test) return { level: 1, text: 'Testi' }
  if (premiumPayDate) return { level: 2, text: 'Maksettu' }
  if (premium) return { level: 1, text: 'Premium' }
}

const TournamentLinkBox = ({ to, tournament, reloadDocument, isPublic }) => {
  const { club, id, name, location, startDate, endDate } = tournament

  const renderOrganizerLogo = () => {
    if (club && club.logoUrl) {
      return (
        <div className="tournament-link__club-logo">
          <img src={club.logoUrl} />
        </div>
      )
    }
  }

  const renderBadge = () => {
    const badge = resolveBadge(tournament, isPublic)
    if (badge) {
      return <div className={`badge badge--${badge.level}`}>{badge.text}</div>
    }
  }

  return (
    <Link to={to} key={id} className="tournament-link" reloadDocument={reloadDocument}>
      {renderOrganizerLogo()}
      <div className="tournament-link__texts">
        <div className="tournament-link__tournament-name">{name}</div>
        <div className="tournament-link__other-info">
          {location}, {formatTournamentDates(startDate, endDate)}
        </div>
      </div>
      {renderBadge()}
    </Link>
  )
}

export default TournamentLinkBox
