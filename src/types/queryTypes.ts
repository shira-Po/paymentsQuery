export type QueryType = "importer" | "agent";
export type ClearingType = "Masab" | "Zahav";
export type ApiMethod = "GET" | "POST" | "PUT" | "DELETE";
export type ApiType = "Masab" | "Zahav" | "Exception";


export interface ColumnDef {
  id: string;
  name: string;
  slotted?: boolean; // האם העמודה מכילה תוכן מיוחד (כמו קישורים או כפתורים) שדורש טיפול שונה בעיצוב
  sortable?: boolean;
  type?: "number" | "string" | "date" | "link" | "icon" | "amount" | "print";
  href?: string; // רק עבור type "link"
}

export interface TransactionRow {
  [key: string]: any;
}

export interface MasabTopFields {
  FreeBalance: number;
  PermanentCeiling: number;
  TemporaryCeiling: number;
  UsedBalance: number;
}

export interface BankAccountItem {
  BankAccount: string;
  UsedBalanceForBankAccount: number;
}

export interface ZahavTopFields {
  ActiveInd: string;
  CreationDate: string;
  RTGSCurrentBalance: number;
  RTGSDeposits: number;
  RTGSRefund: number;
  RTGSUsed: number;
}

export type MappedData =
  | {
    dataType: "List";
    fieldsGridTop: MasabTopFields;
    regularList: BankAccountItem[];
    tableRows: TransactionRow[];
  }
  | {
    dataType: "Details";
    fieldsGridTop: ZahavTopFields;
    regularList: null;
    tableRows: TransactionRow[];
  }
  | {
    dataType: "Exception";
    fieldsGridTop: null;
    regularList: null;
    tableRows: null;
  };

export type ApiResponse =
  | {
    BalanceDetails: {
      FreeBalance: number;
      PermanentCeiling: number;
      QueryDate: string;
      QueryTime: string;
      TemporaryCeiling: number;
      UsedBalance: number;
    }
    BankAccountsList: null | [{
      BankAccount: string;
      UsedBalanceForBankAccount: number;
    }];
    MasabTransactions: null | [{
      Agent: string;
      EntityID: number;
      EntityType: string;
      Importer: string;
      OtherPaymentMethodsAmount: number;
      PaymentAmount: number;
      PaymentDate: string;
      PaymentID: number;
      PaymentOrderStatus: number;
      VatAmount: number
    }];
  }
  | {
    RTGS_Header: {
      ActiveInd: string;
      CreationDate: string;
      QueryDate: string;
      QueryTime: string;
      RTGSCurrentBalance: number;
      RTGSDeposits: number;
      RTGSRefund: number;
      RTGSUsed: number;
    };
    RTGS_Transactions: [{
      EntityID: number;
      EntityType: string;
      OtherPaymentMethodsAmount: number;
      PaymentDate: string;
      PaymentID: number;
      PaymentStatus: string;
      RTGSBalance: number;
      TransactionAmount: number;
      TransactionType: string;
      UpdateUser: string;
      VatAmount: number;
    }];
    ResponseContentHeader: {
      ApplicationID: number;
      TransmitionDateTime: string;
    }
  }
  | {
    Exception: object;
  };

export interface FormFieldsType {
  importerOrAgentType: QueryType,
  importerId: number | null,
  agentId: number | null,
  startDate: string,
  endDate: string,
  bankClearing: ClearingType,
  time: Date | string,
}