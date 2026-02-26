import { xmlToJson } from './Parser';
const exceptionResponse = `kkkk`
const response = `<TSH_NG_8286_Web02_PaymentList><ResponseContentHeader><TransmitionDateTime>20260222T00:00:00+02:00</TransmitionDateTime><ApplicationID>497837677</ApplicationID><Remark xsi:nil="true"/></ResponseContentHeader><PaymentsDetails><GeneralOutputRemarks/><PaymentID>497837677</PaymentID><PaymentType>1</PaymentType><PaymentTypeName>הכנסה</PaymentTypeName><PaymentAmount>346</PaymentAmount><Importer>אוריין ש.מ. בע"מ511068256</Importer><Agent>אוריין ש.מ. בע"מ511068256</Agent><PaymentProcess>הגשת הצהרה</PaymentProcess><EntityType>הצהרת יבוא</EntityType><PaymentStatus>3</PaymentStatus><PaymentStatusName>אושר</PaymentStatusName><paymentMethod>1</paymentMethod><paymentMethodName>מס"ב הכנסה</paymentMethodName><EntityExternalID>26044471413858</EntityExternalID><PaymentDate>20260218T00:00:00</PaymentDate></PaymentsDetails><PaymentsDetails><GeneralOutputRemarks/><PaymentID>497811445</PaymentID><PaymentType>1</PaymentType><PaymentTypeName>הכנסה</PaymentTypeName><PaymentAmount>706</PaymentAmount><Importer>אוריין ש.מ. בע"מ511068256</Importer><Agent>אוריין ש.מ. בע"מ511068256</Agent><PaymentProcess>הגשת הצהרה</PaymentProcess><EntityType>הצהרת יבוא</EntityType><PaymentStatus>3</PaymentStatus><PaymentStatusName>אושר</PaymentStatusName><paymentMethod>1</paymentMethod><paymentMethodName>מס"ב הכנסה</paymentMethodName><EntityExternalID>26044465381038</EntityExternalID><PaymentDate>20260217T00:00:00</PaymentDate></PaymentsDetails><PaymentsDetails><GeneralOutputRemarks/><PaymentID>497786248</PaymentID><PaymentType>1</PaymentType><PaymentTypeName>הכנסה</PaymentTypeName><PaymentAmount>389</PaymentAmount><Importer>אוריין ש.מ. בע"מ511068256</Importer><Agent>אוריין ש.מ. בע"מ511068256</Agent><PaymentProcess>הגשת הצהרה</PaymentProcess><EntityType>הצהרת יבוא</EntityType><PaymentStatus>3</PaymentStatus><PaymentStatusName>אושר</PaymentStatusName><paymentMethod>1</paymentMethod><paymentMethodName>מס"ב הכנסה</paymentMethodName><EntityExternalID>26044466131747</EntityExternalID><PaymentDate>20260216T00:00:00</PaymentDate></PaymentsDetails><PaymentsDetails><GeneralOutputRemarks/><PaymentID>497756670</PaymentID><PaymentType>1</PaymentType><PaymentTypeName>הכנסה</PaymentTypeName><PaymentAmount>608</PaymentAmount><Importer>אוריין ש.מ. בע"מ511068256</Importer><Agent>אוריין ש.מ. בע"מ511068256</Agent><PaymentProcess>הגשת הצהרה</PaymentProcess><EntityType>הצהרת יבוא</EntityType><PaymentStatus>3</PaymentStatus><PaymentStatusName>אושר</PaymentStatusName><paymentMethod>1</paymentMethod><paymentMethodName>מס"ב הכנסה</paymentMethodName><EntityExternalID>26044459190114</EntityExternalID><PaymentDate>20260213T00:00:00</PaymentDate></PaymentsDetails><PaymentsDetails><GeneralOutputRemarks/><PaymentID>497753709</PaymentID><PaymentType>1</PaymentType><PaymentTypeName>הכנסה</PaymentTypeName><PaymentAmount>132</PaymentAmount><Importer>אוריין ש.מ. בע"מ511068256</Importer><Agent>אוריין ש.מ. בע"מ511068256</Agent><PaymentProcess>הגשת הצהרה</PaymentProcess><EntityType>הצהרת יבוא</EntityType><PaymentStatus>3</PaymentStatus><PaymentStatusName>אושר</PaymentStatusName><paymentMethod>1</paymentMethod><paymentMethodName>מס"ב הכנסה</paymentMethodName><EntityExternalID>26044459155190</EntityExternalID><PaymentDate>20260212T00:00:00</PaymentDate></PaymentsDetails></TSH_NG_8286_Web02_PaymentList>`;
const jsonResponse = {
    "tshNg8286Web02PaymentList": {
        "responseContentHeader": {
            "transmitionDateTime": "2026-02-22T00:00:00+02:00",
            "applicationId": "497837677",
            "remark": null
        },
        "paymentsDetails": [
            {
                "generalOutputRemarks": null,
                "paymentId": "787876567",
                "paymentType": 1,
                "paymentTypeName": "הכנסה",
                "paymentAmount": 346,
                "importer": "",
                "agent": "אורן",
                "paymentProcess": "הגשת הצהרה",
                "entityType": "הצהרת יבוא",
                "paymentStatus": 3,
                "paymentStatusName": "אושר",
                "paymentMethod": 1,
                "paymentMethodName": "מס\"ב הכנסה",
                "entityExternalId": "67987079-",
                "paymentDate": "2026-02-18T00:00:00"
            },
            {
                "generalOutputRemarks": null,
                "paymentId": "787876567",
                "paymentType": 1,
                "paymentTypeName": "הכנסה",
                "paymentAmount": 706,
                "importer": "אורית",
                "agent": "שוכר",
                "paymentProcess": "הגשת הצהרה",
                "entityType": "הצהרת יבוא",
                "paymentStatus": 3,
                "paymentStatusName": "אושר",
                "paymentMethod": 1,
                "paymentMethodName": "מס\"ב הכנסה",
                "entityExternalId": "67987079",
                "paymentDate": "2026-02-17T00:00:00"
            },
            {
                "generalOutputRemarks": null,
                "paymentId": "787876567",
                "paymentType": 1,
                "paymentTypeName": "הכנסה",
                "paymentAmount": 389,
                "importer": "אוריי",
                "agent": "אור",
                "paymentProcess": "הגשת הצהרה",
                "entityType": "הצהרת יבוא",
                "paymentStatus": 3,
                "paymentStatusName": "אושר",
                "paymentMethod": 1,
                "paymentMethodName": "מס\"ב הכנסה",
                "entityExternalId": "67987079",
                "paymentDate": "2026-02-16T00:00:00"
            },
            {
                "generalOutputRemarks": null,
                "paymentId": "787876567",
                "paymentType": 1,
                "paymentTypeName": "הכנסה",
                "paymentAmount": 608,
                "importer": "אוןן",
                "agent": "כל בע\"מ",
                "paymentProcess": "הגשת הצהרה",
                "entityType": "הצהרת יבוא",
                "paymentStatus": 3,
                "paymentStatusName": "אושר",
                "paymentMethod": 1,
                "paymentMethodName": "מס\"ב הכנסה",
                "entityExternalId": "67987079",
                "paymentDate": "2026-02-13T00:00:00"
            },
            {
                "generalOutputRemarks": null,
                "paymentId": "787876567",
                "paymentType": 1,
                "paymentTypeName": "הכנסה",
                "paymentAmount": 132,
                "importer": "אורייעא",
                "agent": "אוריין",
                "paymentProcess": "הגשת הצהרה",
                "entityType": "הצהרת יבוא",
                "paymentStatus": 3,
                "paymentStatusName": "אושר",
                "paymentMethod": 1,
                "paymentMethodName": "מס\"ב הכנסה",
                "entityExternalId": "67987079",
                "paymentDate": "2026-02-12T00:00:00"
            }
        ]
    }
};
const detailsResponse = {
    "tshNg8288Web04SinglePaymentDetails": {
        "responseContentHeader": {
            "transmitionDateTime": "2026-02-24T12:01:07.044637+02:00",
            "applicationId": 0,
            "remark": null
        },
        "paymentGeneralDetails": {
            "paymentParagraphs": [
                {
                    "paragrathType": 15,
                    "paragrathTypeName": "מע\"מ יבוא",
                    "paragraphAmount": 237
                },
                {
                    "paragrathType": 36,
                    "paragrathTypeName": "אגרת מחשב",
                    "paragraphAmount": 21
                }
            ],
            "paymentMethods": [
                {
                    "paymentMethod": 1,
                    "paymentMethodName": "מס\"ב הכנסה",
                    "methodAmount": 258,
                    "methodStatus": 3,
                    "methodStatusName": "שולם",
                    "methodStatusDate": "2026-02-05",
                    "bankAccountInfo": "10-677-90000",
                    "customerActivityTypeName": "סוכן מכס",
                    "payerExternalId": 7385,
                    "payerName": "אלי בעמ"
                }
            ],
            "paymentId": 655655777,
            "paymentType": 1,
            "paymentTypeName": "הכנסה",
            "paymentAmount": 258,
            "paymentStatus": 3,
            "paymentStatusName": "אושר",
            "paymentProcess": 1,
            "paymentProcessName": "הגשת הצהרה",
            "entityType": 345,
            "entityTypeName": "הצהרת יבוא",
            "extertnalId": 55777665,
            "externalIdName": "אוריין ש.מ. בע\"מ",
            "agentId": 5668,
            "agentName": "אוריין ש.מ. בע\"מ",
            "entityId": 577777777777,
            "effectiveDateFrom": "2026-02-05",
            "effectiveDateTp": "2026-02-05",
            "generalOutputRemarks": null
        }
    }
}
const mockResponse = detailsResponse; // Change this to jsonResponse or exceptionResponse to test different scenarios
console.log("jsonResponse:", detailsResponse);

export default mockResponse;
