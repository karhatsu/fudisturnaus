import { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router'
import TournamentList from '../public/tournament_list'
import { fetchTournaments } from './api_client'
import { fetchClubsWithoutLogo, fetchUnhandledContactCount } from './api_client'
import AccessContext from '../util/access_context'

const buildLink = (tournament) => `/admin/tournaments/${tournament.id}`

const AdminIndex = () => {
  const [error, setError] = useState(false)
  const [tournaments, setTournaments] = useState(undefined)
  const [search, setSearch] = useState('')
  const [onlyPremium, setOnlyPremium] = useState(false)
  const [unhandledContacts, setUnhandledContacts] = useState('...')
  const [clubsWithoutLogo, setClubsWithoutLogo] = useState('...')
  const accessContext = useContext(AccessContext)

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
      setOnlyPremium={setOnlyPremium}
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
