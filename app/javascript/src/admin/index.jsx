import { useCallback, useContext, useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import TournamentList from '../public/tournament_list'
import { fetchTournaments } from './api_client'
import { fetchClubsWithoutLogo, fetchUnhandledContactCount } from './api_client'
import AccessContext from '../util/access_context'

const buildLink = (tournament) => `/admin/tournaments/${tournament.id}`

const premiumSearchParam = 'premium'
const readPremiumQueryParam = (searchParams) => {
  return !!searchParams.get(premiumSearchParam)
}

const AdminIndex = () => {
  const [error, setError] = useState(false)
  const [tournaments, setTournaments] = useState(undefined)
  const [search, setSearch] = useState('')
  const [searchParams, setSearchParams] = useSearchParams()
  const [onlyPremium, setOnlyPremium] = useState(() => readPremiumQueryParam(searchParams))
  const [unhandledContacts, setUnhandledContacts] = useState('...')
  const [clubsWithoutLogo, setClubsWithoutLogo] = useState('...')
  const accessContext = useContext(AccessContext)

  const toggleOnlyPremium = useCallback(() => {
    setOnlyPremium((prev) => !prev)
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      if (prev.get(premiumSearchParam)) {
        next.delete(premiumSearchParam)
      } else {
        next.set(premiumSearchParam, '1')
      }
      return next
    })
  }, [setSearchParams])

  useEffect(() => {
    fetchTournaments(accessContext, (err, data) => {
      if (err) {
        setError(true)
      } else {
        setTournaments(data)
      }
    })
    fetchUnhandledContactCount(accessContext, (err, data) => {
      if (err) {
        setUnhandledContacts(err)
      } else {
        setUnhandledContacts(data.count)
      }
    })
    fetchClubsWithoutLogo(accessContext, (err, data) => {
      if (err) {
        setClubsWithoutLogo(err)
      } else {
        setClubsWithoutLogo(data.clubs.length)
      }
    })
  }, [accessContext])

  return (
    <TournamentList
      buildLink={buildLink}
      search={search}
      setSearch={setSearch}
      onlyPremium={onlyPremium}
      toggleOnlyPremium={toggleOnlyPremium}
      title="Admin"
      tournaments={tournaments}
      tournamentsError={error}
    >
      <div className="title-2">Hallinta</div>
      <div className="tournament-management__section">
        <Link to="tournaments/new">+ Lisää uusi turnaus</Link>
      </div>
      <div className="tournament-management__section">
        <Link to="clubs">Seurat</Link> ({clubsWithoutLogo})
      </div>
      <div className="tournament-management__section">
        <Link to="contacts">Yhteydenotot</Link> ({unhandledContacts})
      </div>
    </TournamentList>
  )
}

export default AdminIndex
