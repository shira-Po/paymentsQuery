import React, { useEffect, useState } from "react";
import { Input, DatePicker, Dropdown } from "@igds/react";
import { MainSearchContainer } from "multi-channel-core";
import type { FormFieldsType } from "../types/queryTypes";
import styles from "./querySearch.module.scss";

interface Props {
  searchParams: FormFieldsType;
  setSearchParams: React.Dispatch<React.SetStateAction<FormFieldsType>>;
  onSearch: () => void;
  onClear: () => void;
  t: (k: string, o?: any) => string;
}

export const QuerySearch: React.FC<Props> = ({ searchParams, setSearchParams, onSearch, onClear, t }) => {
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const now = searchParams.time || new Date();
  const date = now.toLocaleDateString("he-IL", { day: "2-digit", month: "2-digit", year: "numeric" });
  const time = now.toLocaleTimeString("he-IL", { hour: "2-digit", minute: "2-digit", hour12: false });

  const parseDate = (val: any) => {
    if (!val) return null;
    if (val instanceof Date) return val;
    const str = String(val).trim();
    if (/^\d{4}-\d{2}-\d{2}/.test(str)) return new Date(str);
    const parts = str.split(/[./-]/);
    if (parts.length === 3) {
      return parts[0].length === 4
        ? new Date(+parts[0], +parts[1] - 1, +parts[2])
        : new Date(+parts[2], +parts[1] - 1, +parts[0]);
    }
    const f = new Date(str);
    return isNaN(f.getTime()) ? null : f;
  };

  const handleFieldChange = <K extends keyof FormFieldsType>(name: K, value: FormFieldsType[K]) => {
    setErrors(prev => {
      const next = { ...prev };
      if (name === "importerId" || name === "agentId") { delete next.importerId; delete next.agentId; }
      else { delete next[name as string]; }
      return next;
    });
    setSearchParams(prev => ({ ...prev, [name]: value }));
  };

  const validateAndSearch = () => {
    const newErrors: { [key: string]: string } = {};
    if (!searchParams.importerId && !searchParams.agentId) {
      const msg = "חובה למלא אחד מהשדות מספר סוכן או ח.פ / ת.ז יבואן.";
      newErrors.importerId = msg; newErrors.agentId = msg;
    }
    const start = parseDate(searchParams.startDate), end = parseDate(searchParams.endDate);
    if (start && end && new Date(start).setHours(0, 0, 0, 0) > new Date(end).setHours(0, 0, 0, 0)) {
      newErrors.startDate = "תאריך התחלה לא יכול להיות מאוחר מתאריך סיום";
    }
    if (Object.keys(newErrors).length > 0) return setErrors(newErrors);
    setErrors({});
    onSearch();
  };

  // const { response: recipientResponse } = useSystemTableApiRequest({
  //   tableName: 'MorningMessageRecepient',
  // });

  // useEffect(() => {
  //   if (recipientResponse.data) {
  //     const recipientMapData = recipientResponse.data.map((item: OriginalEntityType) => ({
  //       id: item.ID,
  //       label: item.Name
  //     })).sort((a: DropdownOptionType, b: DropdownOptionType) => a.label.localeCompare(b.label));
  //     setRecipientTypeList(recipientMapData);
  //   }
  // }, [recipientResponse.data]);



  return (
    <MainSearchContainer pageTitle={t("pageTitle")} infoText={t("infoText")}
      buttonsProps={{ onSearch: validateAndSearch, onClear: () => { setErrors({}); onClear(); } }}>
      <div className={styles.container}>
        <div className={styles.inputWrapper}>
          {/* <Dropdown
            label={t('recipientType')}
            name="recipientType"
            value={searchParams.recipientType}
            options={recipientTypeList}
            onChange={handleChange}
          /> */}
          <Input
            label={t("importerId")}
            value={searchParams.importerId}
            onChange={(e) => handleChange("importerId", e.target.value)}
          />
        </div>
        <div className={styles.inputWrapper}>
          <Input
            label={t("agentId")}
            value={searchParams.agentId}
            onChange={(e) => handleChange("agentId", e.target.value)}
          />
        </div>
        <div className={styles.inputWrapper}>
          <Dropdown dir="rtl" label={t("paymentMethod")} name="dropdown" placeholder="בחירה" selected={['3']} />
        </div>
        <div className={styles.inputWrapper}>
          <Input
            label={t("company")}
            value={searchParams.bankNumber}
            onChange={(e) => handleChange("bankNumber", e.target.value)}
          />
        </div>
        <div className={styles.inputWrapper}>
          <DatePicker
            label={t("executionDateFrom")}
            value={searchParams.paymentDateFrom}
            onChange={(e) => handleChange("paymentDateFrom", e.target.value)}
          />
        </div>
        <div className={styles.inputWrapper}>
          <DatePicker
            label={t("executionDateTo")}
            value={searchParams.paymentDateTo}
            onChange={(e) => handleChange("paymentDateTo", e.target.value)}
          />
        </div>
        <div className={styles.inputWrapper}>
          <DatePicker
            label={t("paymentDateFrom")}
            value={searchParams.executionDateFrom}
            onChange={(e) => handleChange("executionDateFrom", e.target.value)}
          />
        </div>
        <div className={styles.inputWrapper}>
          <DatePicker
            label={t("paymentDateTo")}
            value={searchParams.executionDateTo}
            onChange={(e) => handleChange("executionDateTo", e.target.value)}
          />
        </div>
        <div className={styles.inputWrapper}>
          <Input
            label={t("instructionNumber")}
            value={searchParams.instructionNumber}
            onChange={(e) => handleChange("instructionNumber", e.target.value)}
          />
        </div>
        <div className={styles.inputWrapper}>
          <Dropdown dir="rtl" label={t("instructionType")} name="dropdown"  selected={['3']} />
        </div><div className={styles.inputWrapper}>
          <Dropdown dir="rtl" label={t("entityTypeD")} name="dropdown" selected={['3']} />
        </div>
        <div className={styles.inputWrapper}>
          <Input
            label={t("entityNum")}
            value={searchParams.instructionType}
            onChange={(e) => handleChange("instructionType", e.target.value)}
          />
        </div>
         <div className={styles.inputWrapper}>
          <Input
            label={t("bankNumber")}
            value={searchParams.branchNumber}
            onChange={(e) => handleChange("branchNumber", e.target.value)}
          />
        </div> 
        <div className={styles.inputWrapper}>
          <Input
            label={t("branchNumber")}
            value={searchParams.branchNumber}
            onChange={(e) => handleChange("branchNumber", e.target.value)}
          />
        </div>
        <div className={styles.inputWrapper}>
          <Input
            label={t("acountNumber")}
            value={searchParams.currency}
            onChange={(e) => handleChange("currency", e.target.value)}
          />
        </div>
        <div className={styles.inputWrapper}>
          <Dropdown dir="rtl" label={t("processD")} name="dropdown" selected={['3']} />
        </div>
        <div className={styles.inputWrapper}>
          <Input
            label={t("amount")}
            value={searchParams.amount}
            onChange={(e) => handleChange("amount", e.target.value)}
          />
        </div>
        <div className={styles.inputWrapper}>
          <Dropdown dir="rtl" label={t("statusD")} name="dropdown" selected={['3']} />
        </div>
      </div>
      <p className={styles.dateText}>{searchParams.time instanceof Date ? t("queryGenerationTime", { date, time }) : ""}</p>
    </MainSearchContainer>
  );
};