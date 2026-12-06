json.tournaments @tournaments do |tournament|
  json.partial! 'tournament_attributes', tournament: tournament
end
