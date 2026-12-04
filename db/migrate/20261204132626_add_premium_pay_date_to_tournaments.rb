class AddPremiumPayDateToTournaments < ActiveRecord::Migration[8.1]
  def change
    add_column :tournaments, :premium_pay_date, :date
  end
end
