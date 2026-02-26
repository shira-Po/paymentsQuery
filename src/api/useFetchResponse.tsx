import { useApiRequest } from "multi-channel-core";
import mockResponse from "../mocks/mockResponse";

export type ApiMethod = "GET" | "POST" | "PUT" | "DELETE";

export type ApiType = "List" | "Details" | "Exception";

// export interface MappedData {
//     dataType: ApiType,
//     fieldsGridTop: [] | null;
//     BankAccountsList: [] | null;
//     tableRows: [] | null,
// };



const useFetchResponse = ({ url, method }: { url: string; method: ApiMethod }) => {
    const { response } = useApiRequest<ApiResponse>({ url, method });
    const apiData = mockResponse; // later replace with: response.data
    console.log("API Data:", apiData);

    const isPaymentsList = !!apiData?.tshNg8286Web02PaymentList;
    const isPaymentDetails = !!apiData?.tshNg8288Web04SinglePaymentDetails;
    const isException = !!apiData?.Exception;

    const mappedData: MappedData = {
        dataType: "Exception",
        fieldsGridTop: null,
        regularList: null,
        tableRows: null,
    };
    if (isPaymentsList) {
        const data = apiData?.tshNg8286Web02PaymentList;
        mappedData.dataType = "List";
        mappedData.fieldsGridTop = null;
        mappedData.regularList = null;
        mappedData.tableRows = data?.paymentsDetails;
    } else if (isPaymentDetails) {
        const data = apiData?.tshNg8288Web04SinglePaymentDetails;
        mappedData.dataType = "Details";
        mappedData.fieldsGridTop = data?.paymentGeneralDetails;
        mappedData.regularList = data?.paymentGeneralDetails.paymentParagraphs;
        mappedData.tableRows =  data?.paymentGeneralDetails.paymentMethods;
    }


    return {
        data: apiData,
        mappedData: mappedData,
        isLoading: response.status === "pending",
        isError: response.status === "error",
    };
};

export default useFetchResponse;
