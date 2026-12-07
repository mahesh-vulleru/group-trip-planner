import { NextResponse } from "next/server";
import { getTrip } from "../../../../../lib/store";

export function computeSettlements(expenses, members) {
  const balances = {};
  for (const m of members) balances[m.name] = 0;

  for (const ex of expenses) {
    const splitAmong = ex.splitAmong?.length ? ex.splitAmong : members.map((m) => m.name);
    const share = ex.amount / splitAmong.length;
    balances[ex.paidBy] = (balances[ex.paidBy] || 0) + ex.amount;
    for (const person of splitAmong) {
      balances[person] = (balances[person] || 0) - share;
    }
  }

  const debtors = [];
  const creditors = [];
  for (const [name, bal] of Object.entries(balances)) {
    const rounded = Math.round(bal);
    if (rounded < -1) debtors.push({ name, amount: -rounded });
    else if (rounded > 1) creditors.push({ name, amount: rounded });
  }

  const transfers = [];
  let i = 0;
  let j = 0;
  while (i < debtors.length && j < creditors.length) {
    const pay = Math.min(debtors[i].amount, creditors[j].amount);
    if (pay > 0) {
      transfers.push({
        from: debtors[i].name,
        to: creditors[j].name,
        amount: pay,
      });
    }
    debtors[i].amount -= pay;
    creditors[j].amount -= pay;
    if (debtors[i].amount === 0) i++;
    if (creditors[j].amount === 0) j++;
  }
  return transfers;
}

export async function GET(_req, { params }) {
  const trip = getTrip(params.code);
  if (!trip) return NextResponse.json({ error: "Trip not found" }, { status: 404 });
  return NextResponse.json({
    expenses: trip.expenses,
    settlements: computeSettlements(trip.expenses, trip.members),
  });
}

export async function POST(req, { params }) {
  const trip = getTrip(params.code);
  if (!trip) return NextResponse.json({ error: "Trip not found" }, { status: 404 });

  try {
    const { title, amount, paidBy, splitAmong } = await req.json();
    if (!title || !amount || !paidBy) {
      return NextResponse.json(
        { error: "Title, amount, and paidBy are required" },
        { status: 400 }
      );
    }
    const expense = {
      id: `ex-${Date.now()}`,
      title: title.trim(),
      amount: Number(amount),
      paidBy,
      splitAmong:
        Array.isArray(splitAmong) && splitAmong.length > 0
          ? splitAmong
          : trip.members.map((m) => m.name),
    };
    trip.expenses.push(expense);
    return NextResponse.json(
      {
        expense,
        expenses: trip.expenses,
        settlements: computeSettlements(trip.expenses, trip.members),
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
