import { useState } from "react";
import { useTranslation } from "multi-channel-core";
import useFetchResponse from "../api/useFetchResponse";
import { QuerySearch } from "../components/querySearch/querySearch";
import { ResultContainer } from "../components/resultContainer/resultContainer";
import { PaymentsDetails } from "../components/paymentsDetails/paymentsDetails";
import type { FormFieldsType } from "../types/queryTypes";


export function QueryPage() {
    const now = new Date();
    const todayDate = now.toLocaleDateString("he-IL", { day: "2-digit", month: "2-digit", year: "numeric", });
    now.setDate(now.getDate() + 1);
    const tomorrowDate = now.toLocaleDateString("he-IL", { day: "2-digit", month: "2-digit", year: "numeric", });
    const formFieldsInitialData: FormFieldsType = {
        importerOrAgentType: "importer",
        importerId: 89,
        agentId: null,
        startDate: todayDate,
        endDate: tomorrowDate,
        bankClearing: "Masab",
        time: "",
    };

    const { t } = useTranslation();
    const [searchParams, setSearchParams] = useState<FormFieldsType>(formFieldsInitialData);
    const [showResults, setShowResults] = useState(false);
    const [responseData, setResponseData] = useState<any>(null);

    const { data, mappedData } = useFetchResponse({
        url: "",
        method: "GET",
    });

    const handleSearch = () => {
        setResponseData(data);
        console.log("data", data)
        setShowResults(true);
        setSearchParams((prev) => ({
            ...prev,
            time: new Date(),
        }));
    };

    const handleClear = () => {
        setShowResults(false);
        setSearchParams(formFieldsInitialData);
    }
   
    return (
        <PaymentsDetails  data={mappedData} t={t}/>
        // <div className="App">
        //     <QuerySearch
        //         searchParams={searchParams}
        //         setSearchParams={setSearchParams}
        //         onSearch={handleSearch}
        //         onClear={handleClear}
        //         t={t}
        //     />

        //     {showResults && responseData && (
        //         <ResultContainer
        //             responseData={responseData}
        //             mappedData={mappedData}
        //             t={t}
        //         />
        //     )}
        // </div>
    );
}

export default QueryPage;
