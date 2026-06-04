require 'rails_helper'

RSpec.describe Expense, type: :model do
  let(:category) { Category.create!(name: "Food") }

  it "allows today's date" do
    expense = Expense.new(description: "Lunch", amount: 100, category: category, date: Date.current)

    expect(expense).to be_valid
  end

  it "allows past dates" do
    expense = Expense.new(description: "Lunch", amount: 100, category: category, date: Date.yesterday)

    expect(expense).to be_valid
  end

  it "does not allow future dates" do
    expense = Expense.new(description: "Lunch", amount: 100, category: category, date: Date.tomorrow)

    expect(expense).not_to be_valid
    expect(expense.errors[:date]).to include("cannot be in the future")
  end
end
