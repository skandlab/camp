import { DropdownItemProps } from "semantic-ui-react";

export type TypeComparisionData = {
	columns: string[];
	index: string[];
	values: number[][];
	kegg_id: string[];
};

export type TypeInfoData = {
	columns: string[];
	index: string[];
	series0_values: number[];
	series1_values: number[];
};

export type TypeRouterProps = {
	comparisionType: TypeComparision;
	tumorType: TypeTumorLists;
	pathwayId: string;
};

export type TypeTumorLists =
	| "HNSC"
	| "LGG"
	| "LUAD"
	| "KIRP"
	| "OV"
	| "LUSC"
	| "KIRC"
	| "BLCA"
	| "GBM"
	| "UCEC"
	| "STAD"
	| "THCA"
	| "ESCA"
	| "BRCA"
	| "PAAD"
	| "PRAD"
	| "CRC"
	| "SKCM"
	| "LIHC"
	| "CESC";

export type TypeComparision = "cs" | "cn" | "cc";

export const URL_NAVBAR_LOGO = require("../assets/logo.svg");
export const URL_ROUTE_PREFIX = "/ui";
export const URL_API = "/server/";
export const URL_IMAGE = "https://camp.genome.sg/server";

export const ROUTE_HOME = URL_ROUTE_PREFIX + "/";
export const ROUTE_ERROR = URL_ROUTE_PREFIX + "/error";
// update on api.tsx too
export const ROUTE_INFO =
	URL_ROUTE_PREFIX + "/image/:comparisionType/:pathwayId/:tumorType";

export const OPTIONS: DropdownItemProps[] = [
	{ text: "Cancer v/s Stroma", key: "cs", value: "Cancer v/s Stroma" },
	{ text: "Cancer v/s Normal", key: "cn", value: "Cancer v/s Normal" },
	{ text: "Cancer v/s CCLE", key: "cc", value: "Cancer v/s Cell-line" }
];
