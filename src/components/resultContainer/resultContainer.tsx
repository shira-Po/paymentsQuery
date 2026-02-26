import { useState } from "react";
import { Button, Icon, } from "@igds/react";
import { Toast } from "@igds/react"
import { GenericTable, Title } from "multi-channel-core";
import type { ColumnDef, TransactionRow } from "multi-channel-core";
import { useExportToCsv } from "../../hooks/useExportToCsv";
import styles from "./resultContainer.module.scss"
import type { MappedData } from "../../types/queryTypes";

interface Props {
  responseData: any;
  mappedData: MappedData;
  t: (k: string, o?: any) => string;
}

export const ResultContainer = ({  responseData, mappedData, t }: Props) => {
  console.log("data in ResultContainer:", responseData)
  console.log("responseData in ResultContainer:", mappedData);
  const [rowsToExport, setRowsToExport] = useState<TransactionRow[]>([]);
  const { exportToCSV } = useExportToCsv();

  const transactionColumns: ColumnDef[] = [
    { id: "paymentId", name: t("paymentId"), slotted: true, sortable: true, type: "link" },
    { id: "paymentTypeName", name: t("paymentType"), sortable: true, },
    { id: "paymentAmount", name: t("paymentmount"), sortable: true, type: "amount" },
    { id: "importer", name: t("importer"), sortable: true },
    { id: "agent", name: t("agent"), sortable: true },
    { id: "paymentProcess", name: t("process"), sortable: true },
    { id: "entityType", name: t("entityType"), sortable: true },
    { id: "paymentStatusName", name: t("status"), sortable: true },
    { id: "paymentMethodName", name: t("paymentMethod"), sortable: true },
    { id: "entityExternalId", name: t("externalId"), sortable: true },
    { id: "paymentDate", name: t("paymentDate"), sortable: true, type: "date" }
  ];
  console.log("responseData")

  const isException = mappedData.dataType === "Exception";
  const isDetails = mappedData.dataType === "Details";
  const isList = mappedData.dataType === "List";
  const isRows = mappedData.tableRows !== null;


  return <>
    {isRows && isList && <div className={styles.resultsContainer}>
      <div className={styles.resultsContent}>
        <div className={styles.flexVision}>
          <Title title={t("paymentsTitle")} subTitle="" titleSize={27} titleMargin={0} />
          <Button label={t("exportToFile")} size="medium" variant="primary" icon={<Icon name="file" />} onClick={() => exportToCSV(rowsToExport, transactionColumns, `paymentsInfoExport.csv`)}>{t("exportToFile")}</Button>
        </div>
        <GenericTable rowsData={mappedData.tableRows} columns={transactionColumns} hasSearch onSendCurrentRows={setRowsToExport} />
      </div>
    </div>}
    {isException && <Toast
      type="inline"
      variant="failure"
    >
      <span>
        {responseData?.Exception || t("errorFetchingDetailes")}
      </span>
    </Toast>};
  </>;
};
