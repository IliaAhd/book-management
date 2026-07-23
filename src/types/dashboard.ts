export interface DashboardResponse {
  activeLoans: number;
  memberCount: number;
  outOfStock: [{ callNo: string; id: string; title: string }];
  overdueLoans: number;
  totalCopies: number;
  upcomingDue: [
    {
      id: string;
      bookTitle: string;
      dueDate: Date;
      memberName: string;
      memberPhone: string;
      overdue: boolean;
    },
  ];
}
