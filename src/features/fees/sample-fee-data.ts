/**
 * Illustrative demo fee structure & sample payment history for an anonymous
 * Indian B.Tech engineering college.
 *
 * Explicitly for UI preview/demonstration only — NOT official MMMUT fee data
 * and NOT real student financial transactions.
 */
export type FeeBranchCode = "CSE" | "IT" | "ECE" | "EE" | "ME" | "CE" | "CHE";
export type ResidenceType = "hosteller" | "day_scholar";

export interface FeeLineItem {
  head: string;
  category: "Academic" | "Exam & Admin" | "Hostel & Mess" | "Transport" | "Deposit";
  frequency: "Per Semester" | "Per Year" | "One-Time (Refundable)";
  amountInr: number;
}

export interface SamplePaymentEntry {
  receiptId: string;
  term: string;
  semester: number;
  category: string;
  paidOn: string;
  method: string;
  reference: string;
  amountInr: number;
  status: "Paid" | "Pending" | "Partial";
}

export const FEE_BRANCHES: readonly {
  code: FeeBranchCode;
  name: string;
  tuitionPerSem: number;
  labFeePerSem: number;
}[] = [
  { code: "CSE", name: "Computer Science & Engineering", tuitionPerSem: 45000, labFeePerSem: 6000 },
  { code: "IT", name: "Information Technology", tuitionPerSem: 45000, labFeePerSem: 6000 },
  { code: "ECE", name: "Electronics & Communication Engg.", tuitionPerSem: 42000, labFeePerSem: 5500 },
  { code: "EE", name: "Electrical Engineering", tuitionPerSem: 40000, labFeePerSem: 5000 },
  { code: "ME", name: "Mechanical Engineering", tuitionPerSem: 40000, labFeePerSem: 5500 },
  { code: "CE", name: "Civil Engineering", tuitionPerSem: 38000, labFeePerSem: 4500 },
  { code: "CHE", name: "Chemical Engineering", tuitionPerSem: 38000, labFeePerSem: 5000 },
] as const;

export function buildSemesterFeeBreakdown(
  branchCode: FeeBranchCode,
  semester: number,
  residence: ResidenceType,
  includeBus: boolean,
): {
  items: FeeLineItem[];
  totalInr: number;
} {
  const branch =
    FEE_BRANCHES.find((b) => b.code === branchCode) ?? FEE_BRANCHES[0];

  const items: FeeLineItem[] = [
    {
      head: "Tuition Fee",
      category: "Academic",
      frequency: "Per Semester",
      amountInr: branch.tuitionPerSem,
    },
    {
      head: "Lab & Computing Development",
      category: "Academic",
      frequency: "Per Semester",
      amountInr: branch.labFeePerSem,
    },
    {
      head: "Library & Digital Resources",
      category: "Academic",
      frequency: "Per Semester",
      amountInr: 1500,
    },
    {
      head: "Examination & Evaluation Fee",
      category: "Exam & Admin",
      frequency: "Per Semester",
      amountInr: 2500,
    },
    {
      head: "Student Activity, Sports & Medical",
      category: "Exam & Admin",
      frequency: "Per Semester",
      amountInr: 2000,
    },
  ];

  // One-time refundable admission caution deposits in Semester 1
  if (semester === 1) {
    items.push({
      head: "Institute Caution Money (Refundable)",
      category: "Deposit",
      frequency: "One-Time (Refundable)",
      amountInr: 5000,
    });
  }

  // Annual insurance in odd semesters (Sem 1, 3, 5, 7)
  if (semester % 2 === 1) {
    items.push({
      head: "Student Group Insurance",
      category: "Exam & Admin",
      frequency: "Per Year",
      amountInr: 750,
    });
  }

  if (residence === "hosteller") {
    items.push(
      {
        head: "Hostel Room Rent & Maintenance",
        category: "Hostel & Mess",
        frequency: "Per Semester",
        amountInr: 14000,
      },
      {
        head: "Hostel Electricity & Wi-Fi Charges",
        category: "Hostel & Mess",
        frequency: "Per Semester",
        amountInr: 3000,
      },
      {
        head: "Mess Advance (Adjustable)",
        category: "Hostel & Mess",
        frequency: "Per Semester",
        amountInr: 21000,
      },
    );
    if (semester === 1) {
      items.push({
        head: "Hostel Security Deposit (Refundable)",
        category: "Deposit",
        frequency: "One-Time (Refundable)",
        amountInr: 3000,
      });
    }
  } else if (includeBus) {
    items.push({
      head: "Campus Bus / Transport Pass (Optional)",
      category: "Transport",
      frequency: "Per Semester",
      amountInr: 6500,
    });
  }

  const totalInr = items.reduce((sum, item) => sum + item.amountInr, 0);
  return { items, totalInr };
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Sample illustrative payment history (clearly fictional demo IDs & references).
 */
export function buildSamplePaymentHistory(
  branchCode: FeeBranchCode,
  residence: ResidenceType,
  includeBus: boolean,
): SamplePaymentEntry[] {
  const s1 = buildSemesterFeeBreakdown(branchCode, 1, residence, includeBus).totalInr;
  const s2 = buildSemesterFeeBreakdown(branchCode, 2, residence, includeBus).totalInr;
  const s3 = buildSemesterFeeBreakdown(branchCode, 3, residence, includeBus).totalInr;
  const s4 = buildSemesterFeeBreakdown(branchCode, 4, residence, includeBus).totalInr;

  const partialS3Paid = Math.round(s3 * 0.6);

  return [
    {
      receiptId: "DEMO-RCP-2025-101",
      term: "Year 1 · Semester 1",
      semester: 1,
      category: residence === "hosteller" ? "Academic + Hostel" : "Academic Fee",
      paidOn: "2025-08-04",
      method: "UPI (Demo)",
      reference: "TXN-DEMO-001",
      amountInr: s1,
      status: "Paid",
    },
    {
      receiptId: "DEMO-RCP-2026-102",
      term: "Year 1 · Semester 2",
      semester: 2,
      category: residence === "hosteller" ? "Academic + Hostel" : "Academic Fee",
      paidOn: "2026-01-12",
      method: "Net Banking (Demo)",
      reference: "TXN-DEMO-002",
      amountInr: s2,
      status: "Paid",
    },
    {
      receiptId: "DEMO-RCP-2026-201",
      term: "Year 2 · Semester 3",
      semester: 3,
      category: "Academic (Installment 1)",
      paidOn: "2026-08-09",
      method: "Card (Demo)",
      reference: "TXN-DEMO-003",
      amountInr: partialS3Paid,
      status: "Partial",
    },
    {
      receiptId: "DEMO-DUE-2027-202",
      term: "Year 2 · Semester 4",
      semester: 4,
      category: residence === "hosteller" ? "Academic + Hostel" : "Academic Fee",
      paidOn: "Due: 2027-01-20",
      method: "—",
      reference: "—",
      amountInr: s4,
      status: "Pending",
    },
  ];
}
