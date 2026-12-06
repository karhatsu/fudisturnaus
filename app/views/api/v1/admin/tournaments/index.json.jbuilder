json.tournaments @tournaments do |tournament|
  json.partial! '/api/v1/public/tournaments/tournament_attributes', tournament: tournament
  json.(tournament, :premium_pay_date)
end
