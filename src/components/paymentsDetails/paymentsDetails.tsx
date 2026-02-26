import { useState } from "react";
import { Button, Icon, Table, TableHeader, TableRow } from "@igds/react"
import { Title, FieldsGrid, GenericTable } from "multi-channel-core";
import type { ColumnDef, MappedData } from "multi-channel-core";
import { useNumberFormatter } from "../../hooks/useNumberFormatter";
import styles from "./paymentsDetails.module.scss"

interface Props {
    data: MappedData;
    t: (k: string, o?: any) => string;
}

export const PaymentsDetails = ({ data, t }: Props) => {
    const { formatNumberWithCommas } = useNumberFormatter();
    //בדיקה האם הנתונים שהתקבלו מתאיםמים אם לאת ניווט לעמוד החיפוש הראשי
    // if (data.dataType !== "Masab") {
    //     return null; // or loader / error UI
    // }

    const fieldsData = data.fieldsGridTop;
    const rtData = data.regularList;
    console.log("fieldsData:", fieldsData);
    console.log("rtData:", rtData);
    const tableRowsData = data.tableRows;

    const paymentParagraphColumns: ColumnDef[] = [
        { id: 'paragrathTypeName', name: t('paragraphType'), sortable: true, type: 'string' },
        { id: 'paragraphAmount', name: t('paragraphAmount'), sortable: true, type: 'amount' },
    ];

    const paymentMethodColumns: ColumnDef[] = [
        { id: 'paymentMethodName', name: t('paymentMethodName'), sortable: true, type: "string" },
        { id: 'methodAmount', name: t('methodAmount'), sortable: true, type: "amount" },
        { id: 'methodStatusName', name: t('methodStatusName'), sortable: true, type: "string" },
        { id: 'methodStatusDate', name: t('methodStatusDate'), sortable: true, type: "date" },
        { id: 'bankAccountInfo', name: t('bankAccountInfo'), sortable: true, type: "string" },
        { id: 'customerActivityTypeName', name: t('customerActivityTypeName'), sortable: true, type: "string" },
        { id: 'payerExternalId', name: t('payerExternalId'), sortable: true, type: "number" },
        { id: 'payerName', name: t('payerName'), sortable: true, type: "string" },
    ];
    return (
        <div className={styles.resultsContainer}>
            <div className={styles.resultsContent}>
                <div className={styles.flexVision}>
                    <Title title={t("paymentTitle")} subTitle="" titleSize={27} titleMargin={0} />
                </div>

                <FieldsGrid
                    fields={[
                        { label: t("paymentId"), value: fieldsData.paymentId },
                        { label: t("paymentType"), value: fieldsData.paymentTypeName },
                        { label: t("paymentStatus"), value: fieldsData.paymentStatusName },
                        { label: t("paymentAmount"), value: formatNumberWithCommas(fieldsData.paymentAmount, true) },
                        { label: t("paymentProcess"), value: fieldsData.paymentProcessName },
                        { label: t("entityType"), value: fieldsData.entityTypeName },
                        { label: t("agentName"), value: fieldsData.agentName },
                        { label: t("externalIdName"), value: fieldsData.externalIdName },
                        { label: t("effectiveDateFrom"), value: fieldsData.effectiveDateFrom },
                        { label: t("effectiveDateTp"), value: fieldsData.effectiveDateTp },
                    ]}
                />

                <div className={styles.flexVision}>
                    <Title title={t("paymentsParagraphTitle")} subTitle="" titleSize={20} titleMargin={0} />
                </div>
                {rtData && <GenericTable rowsData={rtData} columns={paymentParagraphColumns} />}
                <div className={styles.flexVision}>
                    <Title title={t("paymentsMethodTitle")} subTitle="" titleSize={20} titleMargin={0} />
                </div>
                {tableRowsData && <GenericTable rowsData={tableRowsData} columns={paymentMethodColumns} hasSearch />}
            </div>
        </div>
    );
};
