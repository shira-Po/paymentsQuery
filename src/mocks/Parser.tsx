import { XMLParser } from "fast-xml-parser";

export function xmlToJson(xmlString: string): any {
    const parser = new XMLParser({
        ignoreAttributes: false,
        attributeNamePrefix: "",
        parseAttributeValue: true,
        trimValues: true,
    });

    return parser.parse(xmlString);
}
